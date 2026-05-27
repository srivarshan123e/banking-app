import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {

  balance = 1000;
  amount = 0;

  transfer() {
    if (this.amount <= this.balance) {
      this.balance -= this.amount;
    }
  }
}