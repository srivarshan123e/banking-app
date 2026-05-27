import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {

  balance: number = 1000;   // ✅ define variable
  amount: number = 0;       // ✅ define variable

  transfer() {              // ✅ define method
    if (this.amount <= this.balance) {
      this.balance -= this.amount;
    }
  }
}
