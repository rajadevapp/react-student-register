
import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import StudentList from './studentList';
import StudentAdd from './studentAdd';
import StudentEdit from './studentEdit';
import StudentFavList from './favStudentList';
function App() {
  
  return (
    <>
          <BrowserRouter>
            <Routes>
                <Route path="/" element={<StudentList />} />
                <Route path="/student/favorite" element={<StudentFavList />} />
                <Route path="/student/add" element={<StudentAdd />} />
                <Route path="/student/edit/:id" element={<StudentEdit />} />
            </Routes>
        </BrowserRouter>
    </>
  )

}

export default App
