import { Component } from '@angular/core';
import { Employee } from '../../models/employee';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { EmployeeService } from '../../services/employee.service';
import { EmployeeCardComponent } from '../employee-card/employee-card.component';

@Component({
  selector: 'app-employee-detail',
  standalone: true,
  imports: [CommonModule, EmployeeCardComponent],
  template: `
    <h2>Employee Detail</h2>
    <app-employee-card *ngIf="employee" [employee]="employee"></app-employee-card>
  `
})
export class EmployeeDetailComponent {
  employee!: Employee;

  constructor(private route: ActivatedRoute,
              private empService: EmployeeService) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.empService.getEmployee(+id).subscribe(data => {
        this.employee = data;
      });
    }
  }

}
