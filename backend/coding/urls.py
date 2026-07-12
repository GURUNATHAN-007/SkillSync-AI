from django.urls import path
from .views import CodingProblemListView, RunCodeView

urlpatterns = [
    path("", CodingProblemListView.as_view()),
    path("run/", RunCodeView.as_view()),
]