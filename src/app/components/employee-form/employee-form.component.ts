import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { EmployeeService } from '../../services/employee.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './employee-form.component.html',
  styleUrl: './employee-form.component.css'
})
export class EmployeeFormComponent {
  employeeForm = this.fb.group({
  id: [0],
  name: ['', Validators.required],
  email: ['', [Validators.required, Validators.email]],
  department: [''],
  salary: [0, [Validators.required, Validators.min(1000)]]
});

  constructor(
    private fb: FormBuilder,
    private empService: EmployeeService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.empService.getEmployee(+id).subscribe(emp => {
        this.employeeForm.patchValue(emp);
      });
    }
  }

  onSubmit() {
    if (this.employeeForm.invalid) return;

    const emp = this.employeeForm.value as any;

    if (emp.id) {
      this.empService.updateEmployee(emp).subscribe(() => {
        this.router.navigate(['/']);
      });
    } else {
      this.empService.addEmployee(emp).subscribe(() => {
        this.router.navigate(['/']);
      });
    }
  }

}
