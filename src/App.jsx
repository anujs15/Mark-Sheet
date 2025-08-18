import { useState, useEffect } from 'react' // Import React hooks for state management and side effects
import StudentForm from './components/insertionForm' // Import the student form component
import TableData from './components/tabledata' // Import the table component that displays student data
import Modal from './components/Modal' // Import the modal component for notifications

function App() {
  // State to store the list of students
  const [students, setStudents] = useState([]);
  // State to store any error messages
  const [error, setError] = useState(null);
  // State to track which student is being edited (by index)
  const [editingIndex, setEditingIndex] = useState(null);
  // State for search functionality - stores the current search term
  const [searchTerm, setSearchTerm] = useState('');
  // State for filtering students by division
  const [divisionFilter, setDivisionFilter] = useState('');
  // State to store modal message content
  const [modalMessage, setModalMessage] = useState('');
  // State to control modal visibility
  const [showModal, setShowModal] = useState(false);

  /**
   * Handles form submission for both creating and updating student records
   * @param {Object} data - The student data from the form
   */
  const handleFormSubmit = (data) => {
    try {
      // Convert string values to numbers for numeric fields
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
        // Update existing student if in edit mode
        setStudents(prev => prev.map((student, i) => 
          i === editingIndex ? formattedData : student
        ));
        setEditingIndex(null); // Exit edit mode
        showMessage("Student record updated successfully!");
      } else {
        // Add new student if not in edit mode
        setStudents(prev => [...prev, formattedData]);
        showMessage("New student record added successfully!");
      }
    } catch (err) {
      console.error("Error managing student:", err);
      setError("Failed to process student data");
    }
  };

  /**
   * Sets the application in edit mode for a specific student
   * @param {number} index - The index of the student to edit
   */
  const handleEditStudent = (index) => {
    setEditingIndex(index);
  };

  /**
   * Deletes a student record
   * @param {number} index - The index of the student to delete
   */
  const handleDeleteStudent = (index) => {
    setStudents(prev => prev.filter((_, i) => i !== index));
    showMessage("Student record deleted successfully!");
  };

  /**
   * Shows a modal with a specified message
   * @param {string} message - The message to display in the modal
   */
  const showMessage = (message) => {
    setModalMessage(message);
    setShowModal(true);
  };

  /**
   * Closes the notification modal
   */
  const closeModal = () => {
    setShowModal(false);
  };

  /**
   * Filters students based on search term and division filter
   */
  const filteredStudents = students.filter(student => {
    // Check if student name includes the search term
    const nameMatches = student.studentName.toLowerCase().includes(searchTerm.toLowerCase());
    
    // Calculate division for filtering
    const total = student.Mark1 + student.Mark2 + student.Mark3 + student.Mark4 + student.Mark5;
    const percentage = (total / 500) * 100;
    let division;
    
    // Determine division based on percentage
    if (percentage >= 60) division = 'First Division';
    else if (percentage >= 45) division = 'Second Division';
    else if (percentage >= 33) division = 'Third Division';
    else division = 'Fail';
    
    // Check if division matches the filter (or if no filter is applied)
    const divisionMatches = !divisionFilter || division === divisionFilter;
    
    // Return true only if both conditions are met
    return nameMatches && divisionMatches;
  });

  return (
    <div className="container mx-auto p-4">
      {/* Display error message if there is an error */}
      {error && (
        <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-6" role="alert">
          <p>{error}</p>
          <button onClick={() => setError(null)} className="font-bold hover:underline ml-2">Dismiss</button>
        </div>
      )}
      
      <div className="flex flex-col md:flex-row gap-6">
        {/* Left column - Student form section */}
        <div className="w-full md:w-1/3 border border-red-500 rounded-lg">
          <div className="bg-white p-4 rounded-lg">
            <h2 className="text-xl font-bold border-b border-red-500 pb-2 mb-4 text-center">
              {editingIndex !== null ? 'Edit Student Record:' : 'Enter Student Record:'}
            </h2>
            {/* Student form component that handles both create and edit operations */}
            <StudentForm 
              onSubmit={handleFormSubmit} 
              initialData={editingIndex !== null ? students[editingIndex] : null}
              isEditing={editingIndex !== null}
              onCancel={() => setEditingIndex(null)}
            />
          </div>
        </div>
        
        {/* Right column - Table section */}
        <div className="w-full md:w-2/3">
          <div className="bg-black p-4 rounded-lg">
            {/* Search and filter controls */}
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
            {/* Table component showing student data with edit/delete functionality */}
            <TableData 
              data={filteredStudents} 
              onDelete={handleDeleteStudent} 
              onEdit={handleEditStudent} 
            />
          </div>
        </div>
      </div>
      
      {/* Notification modal */}
      {showModal && (
        <Modal message={modalMessage} onClose={closeModal} />
      )}
    </div>
  );
}

export default App;
