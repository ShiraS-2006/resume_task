import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CvService } from '../../services/cv';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-cv-preview',
  standalone: true, // חובה שיהיה כתוב standalone: true
  imports: [CommonModule],
  templateUrl: './cv-preview.html',
  styleUrl: './cv-preview.css'
})
export class CvPreview implements OnInit {
  cvData$!: Observable<any>;

  constructor(private cvService: CvService) {}

  ngOnInit() {
    this.cvData$ = this.cvService.cvData$;
  }
}
