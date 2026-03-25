import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CvService } from '../../services/cv';

@Component({
  selector: 'app-personal-details',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './personal-details.html',
  styleUrl: './personal-details.css'
})
export class PersonalDetails {
  /* נימוק: בחרתי ב-Template Driven Form לפרטים האישיים מכיוון שהטופס 
     בעל מבנה שטוח וקבוע, ללא צורך בניהול דינאמי מורכב. */
  
  personalDetails = {
    fullName: '',
    email: '',
    phone: '',
    description: ''
  };

  constructor(private cvService: CvService) {}

  onDataChange() {
    this.cvService.updateData('personal', this.personalDetails);
  }
}
