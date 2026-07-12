from rest_framework import serializers
from django.contrib.auth import get_user_model
from django.contrib.auth import authenticate

User = get_user_model()

class RegisterSerializer(serializers.ModelSerializer):

    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = [
            "username",
            "email",
            "password",
            "phone",
            "role",
        ]

    def create(self, validated_data):

        user = User.objects.create_user(
            username=validated_data["username"],
            email=validated_data["email"],
            password=validated_data["password"],
            phone=validated_data.get("phone", ""),
            role=validated_data.get("role", "student"),
        )

        return user


# ===========================
# Login Serializer
# ===========================

class LoginSerializer(serializers.Serializer):

    email = serializers.EmailField()
    password = serializers.CharField(write_only=True)

    def validate(self, attrs):

        email = attrs.get("email")
        password = attrs.get("password")

        # Check Email
        try:
            user = User.objects.get(email=email)
        except User.DoesNotExist:
            raise serializers.ValidationError({
                "error": "Invalid Email"
            })

        # Check Password
        if not user.check_password(password):
            raise serializers.ValidationError({
                "error": "Invalid Password"
            })

        # Check Active User
        if not user.is_active:
            raise serializers.ValidationError({
                "error": "User account is inactive"
            })

        attrs["user"] = user

        return attrs