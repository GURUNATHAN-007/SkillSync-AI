from django.contrib import admin
from .models import CodingProblem


@admin.register(CodingProblem)
class CodingProblemAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "title",
        "difficulty",
    )

    search_fields = (
        "title",
        "difficulty",
    )

    list_filter = (
        "difficulty",
    )