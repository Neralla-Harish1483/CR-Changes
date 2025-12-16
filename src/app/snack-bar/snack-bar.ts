import { Component, Inject } from '@angular/core';
import { MAT_SNACK_BAR_DATA, MatSnackBarRef } from '@angular/material/snack-bar';
import { MatFormFieldModule } from "@angular/material/form-field";

@Component({
  selector: 'app-snack-bar',
  standalone: true,
  templateUrl: './snack-bar.html',
  styleUrl: './snack-bar.css',
  imports: [MatFormFieldModule],
})
export class SnackBar {

  constructor(
    public snackBarRef: MatSnackBarRef<SnackBar>,
    @Inject(MAT_SNACK_BAR_DATA) public data: any
  ) {}
}
