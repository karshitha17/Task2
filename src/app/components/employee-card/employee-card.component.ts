import { Component, Input } from '@angular/core';
import { Employee } from '../../models/employee';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-employee-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="card">
      <h3>{{employee.name}}</h3>
      <p>{{employee.department}}</p>
      <span class="badge">₹ {{employee.salary}}</span>
    </div>
  `,
  styles: [`
    .card {
      border: 1px solid #ccc;
      padding: 15px;
      border-radius: 8px;
      margin: 10px 0;
    }
    .badge {
      background: #1976d2;
      color: white;
      padding: 5px 10px;
      border-radius: 4px;
    }
  `]
})
export class EmployeeCardComponent {
  @Input() employee!: Employee;
}
