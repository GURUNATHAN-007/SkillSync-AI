from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response


class DashboardAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):

        data = {
            "resume_score": 85,
            "ats_score": 81,
            "job_matches": 42,
            "coding_streak": 15,
            "roadmap_progress": 65,
            "mock_interviews": 12,
            "certificates": 8,
            "applications": 25,
        }

        return Response(data)