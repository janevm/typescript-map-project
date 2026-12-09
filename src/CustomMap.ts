//instructions to every other class on how they can be an argument 
// to the addMarker function
export interface Mappable{
    location: {
        lat: number;
        lng: number;
    };
    markerContent(): string;
    color: string;
}
export class CustomMap{
private googleMap: google.maps.Map;

    constructor(divId: string){
        this.googleMap = new google.maps.Map(document.getElementById(divId) as HTMLElement, {
            zoom: 1,
            center: {
                lat: 0,
                lng: 0
            }
        });
    }
/*
    addUserMarker(user: User):void{
        new google.maps.Marker({
            map: this.googleMap,
            position: {
                lat: user.location.lat,
                lng: user.location.lng
            }
        });
    }
    addCompanyMarker(company: Company):void{
        new google.maps.Marker({
            map: this.googleMap,
            position: {
                lat: company.location.lat,
                lng: company.location.lng
            }
        }); 
    }
*/ 
//ova e losh kod posto se povtoruva kodot i za user i za company

    addMarker(mappable: Mappable/*User | Company*/):void { 
       const marker= new google.maps.Marker({    
        map: this.googleMap,
            position: { 
             lat: mappable.location.lat, 
             lng: mappable.location.lng
            }
        });//ova e solution podobro od prethodnoto, i podobro e so interface so zaednicko location property, so da ne se povtoruva kodot za user i za company
    
    marker.addListener('click', () => {
        const infoWindow = new google.maps.InfoWindow({
            content: mappable.markerContent()
        });
        infoWindow.open(this.googleMap, marker);    
          });
    }
}