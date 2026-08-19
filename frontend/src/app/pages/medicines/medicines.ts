import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { MedicineService } from '../../core/services/medicine';
import { Medicine } from '../../models/medicine';

@Component({
  selector: 'app-medicines',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './medicines.html',
  styleUrls: ['./medicines.css']
})
export class MedicinesComponent implements OnInit {
  medicines: Medicine[] = [];
  medicine: Medicine = { name: '', description: '', stockQuantity: 0, price: 0, type: 'Tablets' };

  constructor(private medicineService: MedicineService) {}

  ngOnInit(): void {
    this.loadMedicines();
  }

  loadMedicines(): void {
    this.medicineService.getMedicines().subscribe((res: any) => {
      this.medicines = res.data;
    });
  }

  addMedicine(): void {
    this.medicineService.createMedicine(this.medicine).subscribe(() => {
      this.loadMedicines();
      // تفريغ الفورم بعد الإضافة
      this.medicine = { name: '', description: '', stockQuantity: 0, price: 0, type: 'Tablets' };
    });
  }

  deleteMedicine(id: string): void {
    if (confirm('هل أنت متأكد من الحذف؟')) {
      this.medicineService.deleteMedicine(id).subscribe(() => {
        this.loadMedicines();
      });
    }
  }
}
