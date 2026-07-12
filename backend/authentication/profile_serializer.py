from rest_framework import serializers
from .models import User


class UserProfileSerializer(serializers.ModelSerializer):

    class Meta:
        model = User
        fields = [
            "id",
            "username",
            "email",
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
            "created_at",
            "updated_at",
        ]

        read_only_fields = (
            "id",
            "email",
            "role",
            "is_verified",
            "created_at",
            "updated_at",
        )