from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import User


@admin.register(User)
class CustomUserAdmin(UserAdmin):

    list_display = (
        "id",
        "email",
        "username",
        "role",
        "is_verified",
        "is_staff",
    )

    search_fields = (
        "email",
        "username",
    )

    ordering = ("id",)

    fieldsets = UserAdmin.fieldsets + (
        (
            "SkillSync AI",
            {
                "fields": (
                    "phone",
                    "role",
                    "profile_image",
                    "github",
                    "linkedin",
                    "portfolio",
                    "college",
                    "department",
                    "skills",
                    "experience",
                    "is_verified",
                )
            },
        ),
    )