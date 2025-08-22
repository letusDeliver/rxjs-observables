import { Component } from "@angular/core";
import { interval, Observable } from "rxjs";

@Component({
  selector: "app-unsubscribe",
  templateUrl: "./unsubscribe.component.html",
  styleUrls: ["./unsubscribe.component.css"],
})
export class UnsubscribeComponent {
  ngOnInit() {
    const observable = new Observable(function (observer) {
      observer.next(1);
      observer.next(2);
      setTimeout(() => {
        observer.next(3) 
        observer.complete();
      }, 2000);

      observer.next(4);
     setTimeout(() => {
       observer.next(5);
     }, 3000);
    });

    const observer = {
      next: (val: number) => console.log('The oberver has received: ', val),
      error: (err: Error) => console.log(err.message),
      complete: () => console.log('The values emission is completed')
    }

    console.log('just before subscribe');

    // observable.subscribe({
    //   next(val) {
    //     console.log("subscriber has received: ", val);
    //   },
    //   error(err: Error) {
    //     console.log(err.message);
    //   },
    //   complete() {
    //     console.log("The observable has done emitting values!!");
    //   },
    // });

    observable.subscribe(observer);
    console.log('After subscribing!!');
  }
}
