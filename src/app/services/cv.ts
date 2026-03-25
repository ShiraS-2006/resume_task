import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CvService { // וודאי שיש כאן export class
  private cvDataSource = new BehaviorSubject<any>({
    personal: {},
    education: []
  });

  cvData$ = this.cvDataSource.asObservable();

  updateData(type: 'personal' | 'education', data: any) {
    const currentData = this.cvDataSource.value;
    this.cvDataSource.next({ ...currentData, [type]: data });
  }
}
