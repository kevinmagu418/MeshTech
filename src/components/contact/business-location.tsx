import {ArrowUpRight, MapPin} from 'lucide-react';

const destination='Sifa Plaza, Kenyatta Road, Nakuru, Kenya';
const mapQuery=encodeURIComponent(destination);

export function BusinessLocation() {
  return <section className="business-location" aria-labelledby="business-location-title">
    <div className="business-location-copy">
      <span className="eyebrow">VISIT OUR NAKURU OFFICE</span>
      <div className="business-location-title-row"><span className="business-location-pin"><MapPin size={20} aria-hidden="true"/></span><h2 id="business-location-title">Find us at Sifa Plaza.</h2></div>
      <p className="business-location-road">Along Kenyatta Road, Nakuru</p>
      <div className="business-location-address"><span>Mesh Tech Solutions</span><strong>Second Floor, Room 3</strong><span>Nakuru, Kenya</span></div>
      <a className="button button-navy business-location-directions" href={`https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`} target="_blank" rel="noopener noreferrer">Get directions <ArrowUpRight size={17} aria-hidden="true"/></a>
    </div>
    <div className="business-location-map">
      <iframe title="Map pin for Mesh Tech Solutions at Sifa Plaza on Kenyatta Road, Nakuru" src={`https://www.google.com/maps?q=${mapQuery}&z=17&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen/>
      <span className="business-map-label"><MapPin size={15} aria-hidden="true"/> Sifa Plaza · Room 3</span>
    </div>
  </section>;
}
