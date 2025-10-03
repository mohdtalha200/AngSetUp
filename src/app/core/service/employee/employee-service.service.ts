import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { Observable } from 'rxjs';
import { IEmployeeList } from '../../model/interface/employee.interface';
import { globalConstant } from '../../constant/global.constant';
import { getPieValue } from '../../helper/common.helper';

@Injectable({
  providedIn: 'root',
})
export class EmployeeServiceService {
  private http = inject(HttpClient);
  globalConst = globalConstant;

  getAllEmp(): Observable<IEmployeeList[]> {
    return this.http.get<IEmployeeList[]>(
      environment.API_URL +
        globalConstant.API_END_POINT_CONTROLLER.EMPLOYEE +
        '/' +
        globalConstant.API_END_POINT_METHOD.EMPLOYEE.GET_ALL_EMPLOYEE
    );
  }

  createNewEmp(obj: any) {
    return this.http.post(
      environment.API_URL +
        this.globalConst.API_END_POINT_CONTROLLER.EMPLOYEE +
        '/' +
        this.globalConst.API_END_POINT_METHOD.EMPLOYEE.CREATE_EMPLOYEE,
      obj
    );
  }

  getValFromHelper(){
    const val = getPieValue()
  }
}
