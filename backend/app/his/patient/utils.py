# from django.db import transaction   
# from django.utils import timezone

# def generate_pid(model,field,prefix,pad = 4):
#     year = timezone.now().year

#     with transaction.atomic():
#         prefix_this_year = f"{prefix}{year}"
#         last = (model.objects.select_for_update()
#                  .filter(**{f"{field}__startswith": prefix_this_year})
#                  .order_by('-' + field)
#                  .first())
        

#         if last:
#             last_pid = last._dict_[field]
#             last_number = int(last_pid.split('-')[-1])
#             new_number = last_number + 1
#         else:
#             new_number = 1

#     return f"{prefix_this_year}-{new_number:0{pad}d}"

from django.db import transaction
from django.utils import timezone


def generate_pid(model, field, prefix, pad=4):
    year = timezone.now().year
    prefix_this_year = f"{prefix}{year}"

    with transaction.atomic():
        last = (
            model.objects
            .select_for_update()
            .filter(**{f"{field}__startswith": prefix_this_year})
            .order_by(f"-{field}")
            .first()
        )

        if last:
            last_pid = getattr(last, field)  # ✅ FIX HERE

            try:
                last_number = int(last_pid.split("-")[-1])
            except (ValueError, AttributeError):
                last_number = 0

            new_number = last_number + 1
        else:
            new_number = 1

    return f"{prefix_this_year}-{new_number:0{pad}d}"