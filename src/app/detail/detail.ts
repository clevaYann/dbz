import { Component,input } from "@angular/core";
import { CharacterDetail } from "../models/charactere";

@Component({
  selector: 'app-detail',
  imports: [],
  templateUrl: './detail.html',
  styleUrl: './detail.css'
})

export class Detail{
  charactere = input.required<CharacterDetail>();

  detailDisplayed=false;
  showDetails():void{
    this.detailDisplayed= !this.detailDisplayed
  }

}
