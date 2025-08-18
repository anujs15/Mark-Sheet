import { useState, useEffect } from 'react' // Import React hooks for state and lifecycle management
import { z } from 'zod' // Import Zod for form validation

// Define validation schema for student data using Zod
const studentSchema = z.object({
  // Name must be 2-50 characters long and contain only alphabets
  studentName: z.string().min(2, "Name must be at least 2 characters").max(50).regex(/^[A-Za-z\s]+$/, "Name can only contain alphabets"),
  // Age must be between 0 and 80
  age: z.string().refine((val) => {
    const num = parseInt(val);
    return num >=0 && num <= 80;
  }, "Age must be between 0 and 80"),
  // Each mark field must be between 0 and 100
  Mark1: z.string().refine((val) => {
    const num = parseInt(val);
    return num >= 0 && num <= 100;
  }, "Marks must be between 0 and 100"),
  Mark2: z.string().refine((val) => {
    const num = parseInt(val);
    return num >= 0 && num <= 100;
  }, "Marks must be between 0 and 100"),
  Mark3: z.string().refine((val) => {
    const num = parseInt(val);
    return num >= 0 && num <= 100;
  }, "Marks must be between 0 and 100"),
  Mark4: z.string().refine((val) => {
    const num = parseInt(val);
    return num >= 0 && num <= 100;
  }, "Marks must be between 0 and 100"),
  Mark5: z.string().refine((val) => {
    const num = parseInt(val);
    return num >= 0 && num <= 100;
  }, "Marks must be between 0 and 100"),
});

/**
 * StudentForm component for creating/editing student records
 * @param {function} onSubmit - Function to handle form submission
 * @param {Object} initialData - Initial data for editing (null for new student)
 * @param {boolean} isEditing - Flag to indicate if form is in edit mode
 * @param {function} onCancel - Function to handle cancellation of edit mode
 */
function StudentForm({ onSubmit, initialData = null, isEditing = false, onCancel }) {
  // State to track form input values
  const [formData, setFormData] = useState({
    studentName: '',
    age: '',
    Mark1: '',
    Mark2: '',
    Mark3: '',
    Mark4: '',
    Mark5: ''
  });

  // State to track validation errors
  const [errors, setErrors] = useState({});
  // State to control result display
  const [showResult, setShowResult] = useState(false);
  // State to store calculated percentage
  const [percentage, setPercentage] = useState(0);
  // State to store calculated division
  const [division, setDivision] = useState('');

  // Effect to populate form when editing an existing record
  useEffect(() => {
    if (initialData) {
      setFormData({
        studentName: initialData.studentName,
        age: initialData.age.toString(),
        Mark1: initialData.Mark1.toString(),
        Mark2: initialData.Mark2.toString(),
        Mark3: initialData.Mark3.toString(),
        Mark4: initialData.Mark4.toString(),
        Mark5: initialData.Mark5.toString(),
      });
    }
  }, [initialData]);

  /**
   * Handles input field changes with validation
   * @param {Object} e - The change event object
   */
  const handleChange = (e) => {
    const { name, value } = e.target;

    // Additional validation for name field - only allow alphabets and spaces
    if (name === "studentName") {
      if (!/^[A-Za-z\s]*$/.test(value)) return;
    }

    // Update form data state
    setFormData(prevData => ({
      ...prevData,
      [name]: value
    }));
  };

  /**
   * Calculates percentage and division based on marks
   */
  const calculateResult = () => {
    // Parse marks as integers (default to 0 if not a valid number)
    const mark1 = parseInt(formData.Mark1) || 0;
    const mark2 = parseInt(formData.Mark2) || 0;
    const mark3 = parseInt(formData.Mark3) || 0;
    const mark4 = parseInt(formData.Mark4) || 0;
    const mark5 = parseInt(formData.Mark5) || 0;
    
    // Calculate total marks and percentage
    const totalMarks = mark1 + mark2 + mark3 + mark4 + mark5;
    const calculatedPercentage = (totalMarks / 500) * 100;
    
    // Determine division based on percentage
    let calculatedDivision;
    if (calculatedPercentage >= 75) {
      calculatedDivision = 'First Division';
    } else if (calculatedPercentage >= 60) {
      calculatedDivision = 'Second Division';
    } else if (calculatedPercentage >= 33) {
      calculatedDivision = 'Third Division';
    } else {
      calculatedDivision = 'Fail';
    }
    
    // Update state with calculated results
    setPercentage(calculatedPercentage.toFixed(2));
    setDivision(calculatedDivision);
    setShowResult(true);
  };

  /**
   * Handles form submission with validation
   * @param {Object} e - The submit event object
   */
  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      // Validate form data using Zod schema
      const validatedData = studentSchema.parse(formData);
      console.log("Form submitted with data:", validatedData);

      // Call the parent component's submit handler with validated data
      onSubmit(validatedData);
      
      // Show results if adding a new student, or clear form if editing
      if (!isEditing) {
        calculateResult();
      } else {
        handleClear();
      }
      
      // Clear any previous validation errors
      setErrors({});
      
    } catch (error) {
      console.error("Form validation error:", error);
      // Format and display Zod validation errors
      if (error instanceof z.ZodError) {
        const formattedErrors = {};
        error.errors.forEach((err) => {
          formattedErrors[err.path[0]] = err.message;
        });
        setErrors(formattedErrors);
      }
    }
  };

  /**
   * Resets the form to its initial state
   */
  const handleClear = () => {
    setFormData({
      studentName: '',
      age: '',
      Mark1: '',
      Mark2: '',
      Mark3: '',
      Mark4: '',
      Mark5: ''
    });
    setErrors({});
    setShowResult(false);
  };

  return (
    <div className="w-full">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-3">
          {/* Student name input field */}
          <div>
            <label className="block text-sm font-medium mb-1">Student Name:</label>
            <input
              type="text"
              name="studentName"
              value={formData.studentName}
              onChange={handleChange}
              required
              placeholder="Enter name"
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            />
            {/* Show error message if validation fails */}
            {errors.studentName && (
              <span className="text-red-500 text-xs">{errors.studentName}</span>
            )}
          </div>
          
          {/* Age input field */}
          <div>
            <label className="block text-sm font-medium mb-1">Student Age:</label>
            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleChange}
              required
              placeholder="Enter age"
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            />
            {/* Show error message if validation fails */}
            {errors.age && (
              <span className="text-red-500 text-xs">{errors.age}</span>
            )}
          </div>

          {/* Create 5 subject mark input fields */}
          {[1, 2, 3, 4, 5].map((num) => (
            <div key={num}>
              <label className="block text-sm font-medium mb-1">Marks {num}:</label>
              <input
                type="number"
                name={`Mark${num}`}
                value={formData[`Mark${num}`]}
                onChange={handleChange}
                min="0"
                max="100"
                required
                placeholder="Enter marks"
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              />
              {/* Show error message if validation fails */}
              {errors[`Mark${num}`] && (
                <span className="text-red-500 text-xs">{errors[`Mark${num}`]}</span>
              )}
            </div>
          ))}
        </div>

        {/* Form action buttons */}
        <div className="pt-4 flex gap-2">
          {/* Submit/Update button */}
          <button
            type="submit"
            className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-2 px-4 rounded"
          >
            {isEditing ? 'Update' : 'Submit'}
          </button>
          
          {/* Clear button */}
          <button
            type="button"
            onClick={handleClear}
            className="w-full bg-red-400 hover:bg-red-500 text-black font-bold py-2 px-4 rounded"
          >
            Clear
          </button>
          
          {/* Cancel button - only shown when editing */}
          {isEditing && (
            <button
              type="button"
              onClick={onCancel}
              className="w-full bg-gray-400 hover:bg-gray-500 text-black font-bold py-2 px-4 rounded"
            >
              Cancel
            </button>
          )}
        </div>
        
        {/* Show results section for new submissions */}
        {!isEditing && showResult && (
          <>
            {/* Display calculated percentage */}
            <div className="mt-4 p-2 bg-green-400 text-center rounded">
              <p className="font-bold">{percentage}%</p>
            </div>
            {/* Display calculated division */}
            <div className="p-2 bg-green-400 text-center rounded">
              <p className="font-bold">{division}</p>
            </div>
          </>
        )}
      </form>
    </div>
  );
}

export default StudentForm;
