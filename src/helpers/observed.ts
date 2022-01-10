import { Observable } from 'rxjs'
type Observed<O> = O extends Observable<infer T> ? T : never

export default Observed
