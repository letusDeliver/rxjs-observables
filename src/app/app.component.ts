import { Component, ElementRef, ViewChild } from '@angular/core';
import { filter, from, fromEvent, map, Observable, of } from 'rxjs';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent{
  title = 'angular-observables';

  data: any[] = [];

  @ViewChild('countIncrease') countIncrement: ElementRef;

  myCount = 0;


  myArr = [1, 2, 3, 4, 5];
  myArr2 = ['A', 'B', 'C', 'D', 'E'];
  myStr = "Kunal";

  // newTask: string = '';
  // myObj = [{
  //   name: 'Kunal',
  //   age: 25,
  //   occu: 'SWE'
  // }]

  // promiseData = Promise.resolve().then(()=>{
  //   console.log('123');
  // })

  promiseData = new Promise((resolve, reject)=>{
    resolve([1, 2, 3, 4, 5]);
  });


  // getNewTask(event: any){
  //   this.newTask = event.target.value;
  //   console.log(this.newTask);
  // }




  //Cretaing an obvservable

  myObservable = new Observable((observer)=>{
    // observer.next([1, 2, 3, 4, 5]);

    setTimeout(() => {
      observer.next(1);
    }, 1000);
    setTimeout(() => {
      observer.next(2);
    }, 2000);
    setTimeout(() => {
      observer.next(3);
    }, 3000);
    setTimeout(() => {
      observer.error(new Error('Something went wrong. Please try again later!'));
    }, 3000);
    setTimeout(() => {
      observer.next(4);
    }, 4000);
    setTimeout(() => {
      observer.next(5);
    }, 5000);
    setTimeout(() => {
      observer.complete();
    }, 6000);
  });

  // myObs2 = of(this.myArr, this.myArr2);

  // myObs3 = from(this.myArr2);
  // myObs3 = from(this.promiseData);
  //  myObs3 = from(this.myObj);

  myObs3 = from([1, 2, 3, 4, 5]);

  // increment(){
  //   let countIncr = fromEvent(this.countIncrement.nativeElement, 'click');
  //   countIncr.subscribe(
  //     {
  //       next: ()=>{
  //         this.myCount++;
  //         console.log('count increased');
  //       }
  //     }
  //   )
  // }

  // ngAfterViewInit() {
  //   this.increment();
    
  // }


  //subscribing to an observable

  getAsyncData(){
  //   this.myObservable.subscribe((val: any)=>{
  //     this.data.push(val);
  //   },
  //   (err: Error)=>{
  //     alert(err.message);
  //   },
  //   ()=>{
  //     alert('data stream completed!!');
  //   }
  // )

    // this.myObservable.subscribe(
    //   {
    //     next: (val: any) => {
    //       this.data.push(val);
    //     },
    //     error(err: Error) {
    //       alert(err.message);
    //     },
    //     complete() {
    //         alert('data stream is completed!!');
    //     },
    //   }
    // );


    // this.myObs2.subscribe(
    //   {
    //     next: (val)=>{
    //       console.log('next was called first!!');
    //       this.data.push(val);
    //     },
    //     error(err: Error){
    //       alert(err.message);
    //     },
    //     complete(){
    //       console.log('completed!!!');
    //       alert('data stream is completed!!!');
    //     }
    //   }
    // )

    this.myObs3.pipe(
      map((val) => val * 5),
      filter((val) => val % 2 === 0),
      map((val) => val * 5)
    ).
    subscribe(
      {
        next: (val)=>{
          // console.log('next is called with value: ', val)
          this.data.push(val);
        },
        error(err: Error){
          alert(err.message);
        },
        complete(){
          alert('data stream is completed!!');
        }
      }
    )
  }
}
