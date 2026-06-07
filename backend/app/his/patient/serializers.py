from rest_framework import serializers
from .models import Patient


class PatientSerializer(serializers.ModelSerializer):

    class Meta:
        model = Patient
        fields = [
            'id',
            'pid',

            # Personal Information
            'first_name',
            'middle_name',
            'last_name',
            'suffix',
            'gender',
            'date_of_birth',
            'civil_status',

            # Contact Information
            'mobile_number',
            'email',
            'address',

            # Emergency Contact
            'emergency_contact_person',
            'emergency_contact_relationship',
            'emergency_contact_number',

            # Additional HIS Fields
            'blood_type',
            'nationality',
            'religion',
            'occupation',
            'place_of_birth',
            'philhealth_no',
            'sss_no',
            'height_cm',
            'weight_kg',
            'allergies',
            'remarks',

            # Audit
            'created_at',
            'updated_at',
            'created_by',
        ]

        read_only_fields = [
            'id',
            'pid',
            'created_at',
            'updated_at',
            'created_by',
        ]


#         from rest_framework import serializers
# from .models import Patient


# class PatientSerializer(serializers.ModelSerializer):

#     class Meta:
#         model = Patient
#         fields = '__all__'

#         read_only_fields = [
#             'id',
#             'pid',
#             'created_at',
#             'updated_at',
#             'created_by',
#         ]