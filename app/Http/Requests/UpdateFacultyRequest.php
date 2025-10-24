<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateFacultyRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     *
     * @return bool
     */
    public function authorize()
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array
     */
    public function rules()
    {
        $facultyId = $this->route('id');
        
        return [
            'faculty_id' => [
                'required',
                'string',
                'max:255',
                Rule::unique('faculty', 'faculty_id')->ignore($facultyId)
            ],
            'name' => 'required|string|max:255',
            'email' => [
                'required',
                'email',
                'max:255',
                Rule::unique('faculty', 'email')->ignore($facultyId)
            ],
            'phone' => 'required|string|max:20',
            'department' => 'required|string|max:255',
            'designation' => 'required|string|max:255',
            'qualification' => 'nullable|string|max:255',
            'joining_date' => 'required|date',
            'status' => 'nullable|in:active,inactive',
            'address' => 'nullable|string',
            'experience' => 'nullable|string|max:255',
            'profile_photo' => 'nullable|image|max:5120|mimes:jpg,jpeg,png,gif'
        ];
    }

    /**
     * Get custom validation messages.
     *
     * @return array
     */
    public function messages()
    {
        return [
            'faculty_id.required' => 'Faculty ID is required.',
            'faculty_id.unique' => 'This Faculty ID already exists.',
            'name.required' => 'Full name is required.',
            'email.required' => 'Email address is required.',
            'email.email' => 'Please provide a valid email address.',
            'email.unique' => 'This email address is already registered.',
            'phone.required' => 'Phone number is required.',
            'department.required' => 'Department is required.',
            'designation.required' => 'Position/Designation is required.',
            'joining_date.required' => 'Date hired is required.',
            'joining_date.date' => 'Please provide a valid date.',
        ];
    }
}
