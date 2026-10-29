import { students, Student } from "./students";
import {StudentCard} from "./StudentCard";

const StudentList = (list: Student[]) => {
    const {sItems, setSItems} = useState(students);
    const remover: (id: number) => void = (id) => {
        setSItems(() => sItems.filter((student: Student) => student.id === id));
    }
    <FlatList 
    data={sItems}
    keyExtractor={(item: Student) => item.id}
    renderItem={(item: Student) => {
        return (
            <StudentCard 
            student={item}
            handleRemove={remover}
            />
        )
    }}
    />

    return ("somthing");
}