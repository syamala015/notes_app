from typing import Optional
from datetime import datetime
from pydantic import BaseModel, ValidationError, model_validator
from django.views.decorators.csrf import csrf_exempt
from .models import Note
import json
from django.http import JsonResponse
from django.core.paginator import Paginator, EmptyPage


class Notedetails(BaseModel):
    title: str
    content: str
    created_at: Optional[datetime] = datetime.now()
    updated_at: Optional[datetime] = datetime.now()

    @model_validator(mode="after")
    def validate_note_data(cls, values):
        if not values.title or not values.content:
            raise ValueError("Title and content cannot be empty.")
        return values

@csrf_exempt
def create_note(request):
    if request.method == 'POST':
        try:
            data = json.loads(request.body)
            print("======>", data)

          
            user = Notedetails(**data)

            Note.objects.create(
                title=user.title,
                content=user.content
            )
            return JsonResponse({"message": "Note created successfully"}, status=200)

        except ValidationError as e:
           
            return JsonResponse({"error": e.errors()}, status=400)
        except Exception as e:
            return JsonResponse({"error": str(e)}, status=400)
    else:
        return JsonResponse({"error": "Invalid request method"}, status=405)


@csrf_exempt
def get_notes(request):
    if request.method == 'GET':
        page_number = int(request.GET.get('page_number'))
        page_size = int(request.GET.get('page_size'))

        if page_number <= 0 or page_size <= 0:
            return JsonResponse({"error": "page_number and page_size must be positive integers"}, status=400)

        noteslist = Note.objects.all()
        paginator = Paginator(noteslist, page_size)
        try:
            page = paginator.page(page_number)
        except EmptyPage:
            return JsonResponse({"error": "Page number out of range"}, status=400)

        return JsonResponse({
            'total_pages': paginator.num_pages,
            'total_notes': paginator.count,
            'notes': list(page.object_list.values())
        }, status=200)
    else:
        return JsonResponse({"error": "Invalid request method"}, status=405)
