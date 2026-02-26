import { Pipe, PipeTransform } from '@angular/core';
import { Employee } from '../models/employee';

@Pipe({
  name: 'employeeFilter',
  standalone: true
})
export class EmployeeFilterPipe implements PipeTransform {

  transform(employees: Employee[], searchText: string): Employee[] {
    if (!employees || !searchText) return employees;

    searchText = searchText.toLowerCase();

    return employees.filter(emp =>
      emp.name.toLowerCase().includes(searchText) ||
      emp.department.toLowerCase().includes(searchText)
    );
  }

}
