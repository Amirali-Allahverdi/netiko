from __future__ import annotations

from typing import Any

from rest_framework import status
from rest_framework.exceptions import (
    Throttled,
    ValidationError as DRFValidationError,
)
from rest_framework.response import Response
from rest_framework.views import exception_handler as drf_exception_handler

from .errors import ApiError

CODE_BY_MESSAGE: dict[str, str] = {
    # Authentication / accounts
    "A user with this email already exists.": "AUTH_EMAIL_EXISTS",
    "Old password is incorrect.": "AUTH_OLD_PASSWORD_INVALID",
    "No such user.": "AUTH_USER_NOT_FOUND",
    "Incorrect authentication credentials.": "AUTH_INVALID_CREDENTIALS",
    "No active account found with the given credentials": "AUTH_INVALID_CREDENTIALS",
    "Token is invalid or expired": "AUTH_TOKEN_INVALID",
    "Token is blacklisted": "AUTH_TOKEN_INVALID",
    "Authentication credentials were not provided.": "AUTHENTICATION_REQUIRED",
    # Workspaces
    "User is already a member.": "WORKSPACE_USER_ALREADY_MEMBER",
    "Not a member.": "WORKSPACE_NOT_MEMBER",
    "Cannot remove the workspace owner.": "WORKSPACE_OWNER_CANNOT_BE_REMOVED",
    "You must be a workspace admin to do this.": "WORKSPACE_ADMIN_REQUIRED",
    # Teams
    "User must join the workspace before joining a team.": (
        "TEAM_USER_JOIN_WORKSPACE_FIRST"
    ),
    "User is already on this team.": "TEAM_USER_ALREADY_MEMBER",
    "You are not a member of this team.": "TEAM_NOT_MEMBER",
    "You must be a team lead or workspace admin to do this.": (
        "TEAM_LEAD_OR_ADMIN_REQUIRED"
    ),
    # Projects / labels
    "You are not a member of this project's team.": "TASK_PROJECT_NOT_TEAM_MEMBER",
    # Tasks / assignment rules
    "Invalid status.": "TASK_INVALID_STATUS",
    "Assignee must be a member of the task's team.": "TASK_ASSIGNEE_NOT_TEAM_MEMBER",
    "Required for label_based strategy.": "ASSIGNMENT_RULE_LABEL_REQUIRED",
    "Required for default_assignee strategy.": "ASSIGNMENT_RULE_TARGET_USER_REQUIRED",
    # DRF / protocol
    "Malformed request.": "INVALID_JSON",
    "You do not have permission to perform this action.": "PERMISSION_DENIED",
}

DRF_CODE_MAP: dict[str, str] = {
    "authentication_failed": "AUTH_INVALID_CREDENTIALS",
    "not_authenticated": "AUTHENTICATION_REQUIRED",
    "token_not_valid": "AUTH_TOKEN_INVALID",
    "permission_denied": "PERMISSION_DENIED",
    "not_found": "NOT_FOUND",
    "method_not_allowed": "METHOD_NOT_ALLOWED",
    "unsupported_media_type": "UNSUPPORTED_MEDIA_TYPE",
    "parse_error": "INVALID_JSON",
    "throttled": "TOO_MANY_REQUESTS",
    "invalid": "VALIDATION_ERROR",
    "validation_error": "VALIDATION_ERROR",
}

STATUS_CODE_MAP: dict[int, str] = {
    status.HTTP_400_BAD_REQUEST: "BAD_REQUEST",
    status.HTTP_401_UNAUTHORIZED: "UNAUTHORIZED",
    status.HTTP_403_FORBIDDEN: "FORBIDDEN",
    status.HTTP_404_NOT_FOUND: "NOT_FOUND",
    status.HTTP_405_METHOD_NOT_ALLOWED: "METHOD_NOT_ALLOWED",
    status.HTTP_409_CONFLICT: "CONFLICT",
    status.HTTP_413_REQUEST_ENTITY_TOO_LARGE: "PAYLOAD_TOO_LARGE",
    status.HTTP_415_UNSUPPORTED_MEDIA_TYPE: "UNSUPPORTED_MEDIA_TYPE",
    status.HTTP_429_TOO_MANY_REQUESTS: "TOO_MANY_REQUESTS",
    status.HTTP_500_INTERNAL_SERVER_ERROR: "INTERNAL_SERVER_ERROR",
    status.HTTP_502_BAD_GATEWAY: "BAD_GATEWAY",
    status.HTTP_503_SERVICE_UNAVAILABLE: "SERVICE_UNAVAILABLE",
    status.HTTP_504_GATEWAY_TIMEOUT: "GATEWAY_TIMEOUT",
}

META_KEYS = {"detail", "code"}


def _flatten(value: Any) -> list[str]:
    if isinstance(value, str):
        return [value]
    if isinstance(value, (list, tuple)):
        messages: list[str] = []
        for item in value:
            messages.extend(_flatten(item))
        return messages
    if isinstance(value, dict):
        messages = []
        for item in value.values():
            messages.extend(_flatten(item))
        return messages
    return [str(value)]


def _is_field_errors(detail: dict) -> bool:
    return any(key not in META_KEYS for key in detail)


def _extract_field_errors(detail: dict) -> dict[str, list[str]]:
    fields: dict[str, list[str]] = {}
    for key, value in detail.items():
        if key in META_KEYS:
            continue
        messages = _flatten(value)
        if messages:
            fields[key] = messages
    if "non_field_errors" in detail:
        fields["_form"] = _flatten(detail["non_field_errors"])
    return fields


def _split_detail(detail: Any) -> tuple[str, dict[str, list[str]], str | None]:
    nested_code: str | None = None

    if isinstance(detail, dict):
        if (
            "detail" in detail
            and isinstance(detail["detail"], str)
            and not _is_field_errors(detail)
        ):
            nested_code = detail.get("code") if isinstance(detail.get("code"), str) else None
            return detail["detail"], {}, nested_code

        if "non_field_errors" in detail:
            messages = _flatten(detail["non_field_errors"])
            return (messages[0] if messages else "One or more fields are invalid."), _extract_field_errors(
                detail
            ), None

        messages = _flatten(detail)
        return (messages[0] if messages else "One or more fields are invalid."), _extract_field_errors(
            detail
        ), None

    if isinstance(detail, (list, tuple)):
        messages = _flatten(detail)
        return (messages[0] if messages else "One or more fields are invalid."), {}, None

    return str(detail), {}, None


def api_exception_handler(exc, context):
    response = drf_exception_handler(exc, context)

    if response is None:
        # Unhandled exception: never leak internal details to the client.
        return Response(
            {"code": "INTERNAL_SERVER_ERROR", "detail": "An unexpected error occurred."},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR,
        )

    detail = getattr(exc, "detail", None)
    message, field_errors, nested_code = _split_detail(detail)

    code = getattr(exc, "code", None) or nested_code
    if isinstance(code, str):
        code = DRF_CODE_MAP.get(code, code)

    if not code:
        if isinstance(exc, DRFValidationError):
            code = CODE_BY_MESSAGE.get(message, "VALIDATION_ERROR")
        else:
            code = CODE_BY_MESSAGE.get(message) or STATUS_CODE_MAP.get(
                response.status_code, "ERROR"
            )

    field_errors.update(getattr(exc, "field_errors", {}) or {})

    payload: dict[str, Any] = {"code": code, "detail": message}
    if field_errors:
        payload["field_errors"] = field_errors
    if getattr(exc, "extra", None):
        payload.update(exc.extra)
    if isinstance(exc, Throttled):
        wait = getattr(exc, "wait", None)
        if wait is not None:
            payload["retry_after"] = int(wait)

    response.data = payload
    return response