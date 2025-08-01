import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-portfolio',
  imports: [FormsModule],
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.css'
})
export class Portfolio {
  onplay = false;
  src=""
  display(e: any) {
    this.src= e.target.attributes["data-img"].value;
    this.onplay = true;
    console.log(this.src);
  }
  close(e: any){
    if(e.target.id === "img1"){
      this.onplay = false;
    }

  }
}
