import { Component, OnInit } from '@angular/core';
import { ReservationService } from '../reservation/reservation';
import { Reservation } from '../models/reservation';

@Component({
  selector: 'app-reservation-list',
  standalone: false,
  templateUrl: './reservation-list.html',
  styleUrl: './reservation-list.css',
})
export class ReservationList implements OnInit{
 

  reservations: Reservation[] =[];

  // Dependency injection 
  constructor(private reservationService: ReservationService){

  }


   ngOnInit(): void {
    
   this.reservationService.getReservations().subscribe( reservations => { 
     this.reservations = reservations
    } );
  }

  deleteReservation(id: string){
    this.reservationService.deleteReservation(id).subscribe(() =>{
      console.log("Delete request got processed.")
    });
  }

}
