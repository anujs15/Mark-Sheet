import { useState, useEffect } from 'react'
import StudentForm from './components/insertionForm'
import TableData from './components/tabledata'
import Modal from './components/Modal'

function App() {
  const [students, setStudents] = useState([]);
  const [error, setError] = useState(null);
  const [editingIndex, setEditingIndex] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [divisionFilter, setDivisionFilter] = useState('');
  const [modalMessage, setModalMessage] = useState('');
  const [showModal, setShowModal] = useState(false);

  const handleFormSubmit = (data) => {
    try {
      // check numeric fields are parsed as numbers or not
      const formattedData = {
        ...data,
        age: parseInt(data.age),
        Mark1: parseInt(data.Mark1),
        Mark2: parseInt(data.Mark2),
        Mark3: parseInt(data.Mark3),
        Mark4: parseInt(data.Mark4),
        Mark5: parseInt(data.Mark5)
      };
      
      if (editingIndex !== null) {
        // Update existing student
        setStudents(prev => prev.map((student, i) => 
          i === editingIndex ? formattedData : student
        ));
        setEditingIndex(null);
        showMessage("Student record updated successfully!");
      } else {
        // Add new student
        setStudents(prev => [...prev, formattedData]);
        showMessage("New student record added successfully!");
      }
    } catch (err) {
      console.error("Error managing student:", err);
      setError("Failed to process student data");
    }
  };

  const handleEditStudent = (index) => {
    setEditingIndex(index);
  };

  const handleDeleteStudent = (index) => {
    setStudents(prev => prev.filter((_, i) => i !== index));
    showMessage("Student record deleted successfully!");
  };

  const showMessage = (message) => {
    setModalMessage(message);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
  };

  // Filter students based on search term and division filter
  const filteredStudents = students.filter(student => {
    // Check if name includes search term
    const nameMatches = student.studentName.toLowerCase().includes(searchTerm.toLowerCase());
    
    // Calculate division for filtering
    const total = student.Mark1 + student.Mark2 + student.Mark3 + student.Mark4 + student.Mark5;
    const percentage = (total / 500) * 100;
    let division;
    
    if (percentage >= 60) division = 'First Division';
    else if (percentage >= 45) division = 'Second Division';
    else if (percentage >= 33) division = 'Third Division';
    else division = 'Fail';
    
    // Check if division matches filter
    const divisionMatches = !divisionFilter || division === divisionFilter;
    
    return nameMatches && divisionMatches;
  });

  return (
    <div className="container mx-auto p-4">
      {error && (
        <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-6" role="alert">
          <p>{error}</p>
          <button onClick={() => setError(null)} className="font-bold hover:underline ml-2">Dismiss</button>
        </div>
      )}
      
      <div className="flex flex-col md:flex-row gap-6">
        <div className="w-full md:w-1/3 border border-red-500 rounded-lg">
          <div className="bg-white p-4 rounded-lg">
            <h2 className="text-xl font-bold border-b border-red-500 pb-2 mb-4 text-center">
              {editingIndex !== null ? 'Edit Student Record:' : 'Enter Student Record:'}
            </h2>
            <StudentForm 
              onSubmit={handleFormSubmit} 
              initialData={editingIndex !== null ? students[editingIndex] : null}
              isEditing={editingIndex !== null}
              onCancel={() => setEditingIndex(null)}
            />
          </div>
        </div>
        
        <div className="w-full md:w-2/3">
          <div className="bg-black p-4 rounded-lg">
            <div className="flex flex-col md:flex-row gap-4 mb-4 text-white">
              <div className="w-full md:w-1/2">
                <label className="block text-sm font-medium mb-1">Search by Name:</label>
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Enter student name..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-black"
                />
              </div>
              <div className="w-full md:w-1/2">
                <label className="block text-sm font-medium mb-1">Filter by Division:</label>
                <select
                  value={divisionFilter}
                  onChange={(e) => setDivisionFilter(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-black"
                >
                  <option value="">All Divisions</option>
                  <option value="First Division">First Division</option>
                  <option value="Second Division">Second Division</option>
                  <option value="Third Division">Third Division</option>
                  <option value="Fail">Fail</option>
                </select>
              </div>
            </div>
            <TableData 
              data={filteredStudents} 
              onDelete={handleDeleteStudent} 
              onEdit={handleEditStudent} 
            />
          </div>
        </div>
      </div>
      
      {showModal && (
        <Modal message={modalMessage} onClose={closeModal} />
      )}
    </div>
  );
}

export default App;
