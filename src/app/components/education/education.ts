import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, FormArray, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { CvService } from '../../services/cv';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './education.html',
  styleUrl: './education.css'
})
export class Education implements OnInit {
  educationForm!: FormGroup;

  /* נימוק: בחרתי ב-Reactive Forms להשכלה מכיוון שהטופס דורש הוספה דינאמית 
     של שדות (FormArray) וולידציות מורכבות התלויות בסטטוס הלימודים. */

  constructor(private fb: FormBuilder, private cvService: CvService) {}

  ngOnInit() {
    this.educationForm = this.fb.group({
      educations: this.fb.array([this.createEducationItem()])
    });

    this.educationForm.valueChanges.subscribe(value => {
      this.cvService.updateData('education', value.educations);
    });
  }

  createEducationItem(): FormGroup {
    const group = this.fb.group({
      institution: ['', Validators.required],
      degree: ['', Validators.required],
      field: ['', Validators.required],
      startDate: ['', Validators.required],
      endDate: ['', Validators.required],
      status: ['finished', Validators.required],
      grade: ['', [Validators.required, Validators.min(0), Validators.max(100)]],
      isExcellence: [false],
      description: ['', Validators.required],
      courses: this.fb.array([this.fb.control('', Validators.required)])
    }, { validators: this.dateValidator });

    group.get('status')?.valueChanges.subscribe(status => {
      const endCtrl = group.get('endDate');
      if (status === 'studying') {
        endCtrl?.clearValidators();
      } else {
        endCtrl?.setValidators([Validators.required]);
      }
      endCtrl?.updateValueAndValidity();
    });

    return group;
  }

  dateValidator(group: AbstractControl): ValidationErrors | null {
    const start = group.get('startDate')?.value;
    const end = group.get('endDate')?.value;
    const status = group.get('status')?.value;
    if (status === 'finished' && start && end && new Date(start) > new Date(end)) {
      return { dateError: true };
    }
    return null;
  }

  get educations() { return this.educationForm.get('educations') as FormArray; }
  getCourses(i: number) { return this.educations.at(i).get('courses') as FormArray; }

  addEducation() { this.educations.push(this.createEducationItem()); }
  removeEducation(i: number) { if (this.educations.length > 1) this.educations.removeAt(i); }
  addCourse(i: number) { this.getCourses(i).push(this.fb.control('', Validators.required)); }
  removeCourse(i: number, j: number) { if (this.getCourses(i).length > 1) this.getCourses(i).removeAt(j); }
}