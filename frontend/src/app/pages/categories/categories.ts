import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { CategoryService } from '../../core/services/category';
import { Category } from '../../models/category';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './categories.html',
  styleUrls: ['./categories.css']
})
export class CategoriesComponent implements OnInit {
  categories: Category[] = [];
  category: Category = { title: '', description: '', active: true };

  constructor(private categoryService: CategoryService) {}

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories(): void {
    this.categoryService.getCategories().subscribe((res: any) => {
      this.categories = res.data;
    });
  }

  addCategory(): void {
    this.categoryService.createCategory(this.category).subscribe(() => {
      this.loadCategories();
      // تفريغ الفورم بعد الإضافة بنجاح
      this.category = { title: '', description: '', active: true }; 
    });
  }

  deleteCategory(id: string): void {
    if (confirm('هل أنت متأكد من الحذف؟')) {
      this.categoryService.deleteCategory(id).subscribe(() => {
        this.loadCategories();
      });
    }
  }
}