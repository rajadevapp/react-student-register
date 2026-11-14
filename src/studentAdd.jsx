import {Link} from 'react-router-dom';
import StudentForm from './studentForm';

function StudentAdd() {
  return (
    <>
     <div className="stu-container">
        <div className="header w-3/4">
            <div>
                <h1>Student Registration</h1>
                <p className="add_new">Add new Student</p>
            </div>
            <div className="button add_new">
                <Link to='/' className="btn" id="back_btn" ><span>Back</span></Link> 
            </div>
        </div>
        <section className="flex items-center justify-center mt-3"  >
            <StudentForm/>
        </section>        
    </div>
    </>
  )
}

export default StudentAdd
