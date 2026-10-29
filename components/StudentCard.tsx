import { Student } from "./students"
import {Text, Image, StyleSheet} from "React";

type scProp = {
    student: Student, 
    handleRemove: (id: any) => void,
}

export const StudentCard = ({student, handleRemove}: scProp) => {
    const {btntxt, setBtntxt} = useState('Show details');
    const handleDetail = () => {
        setBtntxt(btntxt == 'Hide details' ? 'Show details' : btntxt);
        setDetail(detail === null ? (<Detail avg={student.average}/>) : null); // or updater? 
        return;
    }
    
    const {detail, setDetail} = useState(null);


    return (
        <div>fack you
            <div>
                <h2>{student.firstName + ' ' + student.lastName}</h2>
                <p>{student.grade}</p>
                {detail}
                <button onclick={handleDetail}>{btntxt}</button>
                <button onclick={handleRemove(student.id)}>Remove</button>
            </div>
        </div>
    );
};

const Detail = ({avg}) => {
    const badge = avg > 80 ? (<Image source={{uri: "https://png.pngtree.com/png-vector/20220724/ourmid/pngtree-honor-badge-icon-seal-honor-symbol-vector-png-image_38125436.png"}} style={StyleSheet.badge} />) : "";
    return (
        <div  style={styles.detail}>
            <span>{avg}</span>
            {badge}
        </div>
    )
};



const styles = StyleSheet.create({
    badge: {
        height: 30, 
        width: 30,
    }
})