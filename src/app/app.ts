import { Component } from '@angular/core';
import { PersonalDetails } from './components/personal-details/personal-details';
import { Education } from './components/education/education';
import { CvPreview } from './components/cv-preview/cv-preview';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [PersonalDetails, Education, CvPreview], // וודאי שהשמות כאן תואמים ל-export בקבצים שלהם
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {}
