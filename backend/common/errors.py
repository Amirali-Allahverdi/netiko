from __future__ import annotations

from rest_framework import status
from rest_framework.exceptions import APIException


class ApiError(APIException):
    """Base class for business errors that carry a stable, frontend-facing code."""

    code = "ERROR"
    status_code = status.HTTP_400_BAD_REQUEST
    default_detail = "An unexpected error occurred."

    def __init__(
        self,
        detail=None,
        *,
        code: str | None = None,
        status_code: int | None = None,
        field_errors: dict | None = None,
        extra: dict | None = None,
    ) -> None:
        if status_code is not None:
            self.status_code = status_code
        super().__init__(detail, code or self.code)
        if code is not None:
            self.code = code
        self.field_errors = field_errors or {}
        self.extra = extra or {}


class ApiValidationError(ApiError):
    """Field-level validation failure with an optional stable business code."""

    code = "VALIDATION_ERROR"
    status_code = status.HTTP_400_BAD_REQUEST
    default_detail = "One or more fields are invalid."

    def __init__(self, detail=None, *, code: str | None = None, field_errors: dict | None = None) -> None:
        if field_errors is None and isinstance(detail, dict):
            field_errors = detail
        super().__init__(
            detail if detail is not None else self.default_detail,
            code=code or self.code,
            field_errors=field_errors or {},
        )


class ApiNotFoundError(ApiError):
    code = "NOT_FOUND"
    status_code = status.HTTP_404_NOT_FOUND
    default_detail = "The requested resource was not found."


class ApiPermissionDenied(ApiError):
    code = "PERMISSION_DENIED"
    status_code = status.HTTP_403_FORBIDDEN
    default_detail = "You do not have permission to perform this action."


class ApiAuthenticationFailed(ApiError):
    code = "AUTHENTICATION_REQUIRED"
    status_code = status.HTTP_401_UNAUTHORIZED
    default_detail = "Authentication credentials were not provided."


class ApiConflict(ApiError):
    code = "CONFLICT"
    status_code = status.HTTP_409_CONFLICT
    default_detail = "This operation conflicts with the current resource state."


class ApiThrottled(ApiError):
    code = "TOO_MANY_REQUESTS"
    status_code = status.HTTP_429_TOO_MANY_REQUESTS
    default_detail = "Request was throttled."