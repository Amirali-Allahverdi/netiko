from django.test import TestCase
from rest_framework.exceptions import ValidationError as DRFValidationError
from rest_framework.test import APIRequestFactory

from common.errors import ApiAuthenticationFailed, ApiValidationError
from common.exception_handler import api_exception_handler


class ApiExceptionHandlerTests(TestCase):
    def setUp(self):
        self.factory = APIRequestFactory()

    def handle(self, exc):
        response = api_exception_handler(exc, {"request": self.factory.get("/")})
        self.assertIsNotNone(response)
        return response.data

    def test_api_validation_error_keeps_code_and_field_errors(self):
        payload = self.handle(
            ApiValidationError(
                {"status": ["Invalid status."]},
                code="TASK_INVALID_STATUS",
            )
        )

        self.assertEqual(payload["code"], "TASK_INVALID_STATUS")
        self.assertEqual(payload["field_errors"], {"status": ["Invalid status."]})

    def test_drfs_validation_error_uses_validation_code(self):
        payload = self.handle(DRFValidationError({"non_field_errors": ["Invalid."]}))

        self.assertEqual(payload["code"], "VALIDATION_ERROR")
        self.assertEqual(payload["field_errors"]["_form"], ["Invalid."])

    def test_authentication_failed_uses_auth_code(self):
        payload = self.handle(ApiAuthenticationFailed())

        self.assertEqual(payload["code"], "AUTHENTICATION_REQUIRED")

    def test_unhandled_exception_is_generic_500(self):
        response = api_exception_handler(
            RuntimeError("boom"),
            {"request": self.factory.get("/")},
        )

        self.assertEqual(response.status_code, 500)
        self.assertEqual(response.data["code"], "INTERNAL_SERVER_ERROR")