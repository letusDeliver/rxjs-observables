import { Component, OnInit } from "@angular/core";
import {
  AsyncSubject,
  BehaviorSubject,
  Observable,
  ReplaySubject,
  Subject,
} from "rxjs";

@Component({
  selector: "app-subject",
  templateUrl: "./subject.component.html",
  styleUrls: ["./subject.component.css"],
})
export class SubjectComponent implements OnInit {
  ngOnInit(): void {
    // let obs = new Observable((observer) =>{
    //   observer.next(Math.random());
    // });

    // const subj = new Subject();

    // obs.subscribe((val)=> console.log(val));
    // obs.subscribe((val)=> console.log(val));

    // subj.next(Math.random());

    // subj.subscribe((val)=> console.log(val));
    // subj.subscribe((val)=> console.log(val));

    // subj.next(Math.random());

    // const subject = new BehaviorSubject<number>(100);

    // subject.subscribe((val: number)=>{
    //   console.log(val);
    // });

    // subject.subscribe((val: number)=>{
    //   console.log(val);
    // });

    // subject.next(200);

    // subject.subscribe((val: number)=>{
    //   console.log(val);
    // });

    // const subject = new ReplaySubject(3);

    // subject.next(100);
    // subject.next(200);
    // subject.next(300);
    // subject.next(400);

    // subject.subscribe((val)=>{
    //   console.log('subscriber 1', val);
    // });

    // subject.next(500);

    // subject.subscribe((val)=>{
    //   console.log('subscriber 2', val);
    // });

    //Async subject: It will always give the last emitted value to its
    //subscriber after completion

    // const asyncS = new AsyncSubject();

    // asyncS.subscribe((val)=> console.log('subs 1', val)); //receive 200

    // asyncS.next(100);
    // asyncS.next(200); //last emitted value
    // asyncS.complete();

    // asyncS.subscribe((val)=> console.log('subs 2', val)); //receive 200

    // asyncS.next(400);

    // asyncS.subscribe((val)=> console.log('subs 3', val)); //receive 200

    //promise vs observables

    const promise = new Promise(function (resolve, reject) {
      resolve(100);
      resolve(200);
    });

    promise.then((val) => console.log("val returned from promise:", val));

    const obs = new Observable(function (observer) {
      observer.next(100);
      observer.next(200);
    });

    obs.subscribe((val) => {
      console.log("val emitted by observable: ", val);
    });
  }
}
