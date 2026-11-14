import {Link} from 'react-router-dom';
import StudentForm from './studentForm';
import { useParams } from "react-router-dom";

function StudentEdit() {
    const { id } = useParams();
    console.log('id: ', id);
  return (
    <>
     <div className="stu-container">
        <div className="header w-3/4">
            <div>
                <h1>Student Registration</h1>
                <p className="add_new">Edit Student details</p>
            </div>
            <div className="button add_new">
                <Link to='/' className="btn" id="back_btn" ><span>Back</span></Link> 
            </div>
        </div>
        <section className="flex items-center justify-center mt-3"  >
            <StudentForm id={id}/>
        </section>        
    </div>
    </>
  )
}

export default StudentEdit
