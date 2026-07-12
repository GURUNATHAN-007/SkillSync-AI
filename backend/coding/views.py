import shutil
import subprocess
import time
import uuid
from pathlib import Path

from rest_framework.response import Response
from rest_framework.views import APIView

from .models import CodingProblem
from .serializers import CodingProblemSerializer


BASE_DIR = Path(__file__).resolve().parent.parent
RUN_DIR = BASE_DIR / "code_runner"
RUN_DIR.mkdir(parents=True, exist_ok=True)


LANGUAGE_CONFIG = {
    "python": {
        "image": "python:3.11-slim",
        "filename": "main.py",
        "command": "python main.py",
    },
    "javascript": {
        "image": "node:20-slim",
        "filename": "main.js",
        "command": "node main.js",
    },
    "c": {
        "image": "gcc:latest",
        "filename": "main.c",
        "command": "gcc main.c -o main && ./main",
    },
    "cpp": {
        "image": "gcc:latest",
        "filename": "main.cpp",
        "command": "g++ main.cpp -o main && ./main",
    },
    "java": {
        "image": "eclipse-temurin:21-jdk",
        "filename": "Main.java",
        "command": "javac Main.java && java Main",
    },
}


class CodingProblemListView(APIView):
    def get(self, request):
        problems = CodingProblem.objects.all().order_by("id")
        serializer = CodingProblemSerializer(problems, many=True)
        return Response(serializer.data)


class RunCodeView(APIView):
    def post(self, request):
        code = request.data.get("code", "")
        language = request.data.get("language", "javascript")
        stdin = request.data.get("stdin", "")

        if not code.strip():
            return Response(
                {
                    "success": False,
                    "output": "",
                    "error": "Code is required.",
                },
                status=400,
            )

        config = LANGUAGE_CONFIG.get(language)

        if not config:
            return Response(
                {
                    "success": False,
                    "output": "",
                    "error": "Unsupported language.",
                },
                status=400,
            )

        session_id = str(uuid.uuid4())
        work_dir = RUN_DIR / session_id
        work_dir.mkdir(parents=True, exist_ok=True)

        source_file = work_dir / config["filename"]
        source_file.write_text(code, encoding="utf-8")

        # Windows path-a Docker-compatible format-ku convert pannum
        docker_volume_path = work_dir.resolve().as_posix()

        docker_command = [
            "docker",
            "run",
            "--rm",
            "-i",
            "--network",
            "none",
            "--memory",
            "128m",
            "--cpus",
            "0.5",
            "--pids-limit",
            "64",
            "-v",
            f"{docker_volume_path}:/app",
            "-w",
            "/app",
            config["image"],
            "sh",
            "-c",
            config["command"],
        ]

        start_time = time.perf_counter()

        try:
            result = subprocess.run(
                docker_command,
                input=stdin,
                text=True,
                stdout=subprocess.PIPE,
                stderr=subprocess.PIPE,
                timeout=10,
                encoding="utf-8",
                errors="replace",
            )

            elapsed_time = time.perf_counter() - start_time

            stdout = (result.stdout or "").strip()
            stderr = (result.stderr or "").strip()

            if result.returncode == 0:
                return Response(
                    {
                        "success": True,
                        "output": stdout,
                        "error": "",
                        "stderr": stderr,
                        "return_code": result.returncode,
                        "time": f"{elapsed_time:.3f}s",
                    }
                )

            return Response(
                {
                    "success": False,
                    "output": stdout,
                    "error": stderr or "Program execution failed.",
                    "stderr": stderr,
                    "return_code": result.returncode,
                    "time": f"{elapsed_time:.3f}s",
                },
                status=400,
            )

        except subprocess.TimeoutExpired:
            return Response(
                {
                    "success": False,
                    "output": "",
                    "error": "Time Limit Exceeded",
                    "time": "10.000s",
                },
                status=408,
            )

        except FileNotFoundError:
            return Response(
                {
                    "success": False,
                    "output": "",
                    "error": (
                        "Docker command not found. Docker Desktop install "
                        "and start pannirukkingala check pannunga."
                    ),
                },
                status=500,
            )

        except Exception as error:
            return Response(
                {
                    "success": False,
                    "output": "",
                    "error": str(error),
                },
                status=500,
            )

        finally:
            shutil.rmtree(work_dir, ignore_errors=True)