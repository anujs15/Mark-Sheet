import { useState, useEffect } from 'react'
import { z } from 'zod'

const studentSchema = z.object({
  studentName: z.string().min(2, "Name must be at least 2 characters").max(50).regex(/^[A-Za-z\s]+$/, "Name can only contain alphabets"),
  age: z.string().refine((val) => {
    const num = parseInt(val);
    return num >=0 && num <= 80;
  }, "Age must be between 0 and 80"),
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

function StudentForm({ onSubmit, initialData = null, isEditing = false, onCancel }) {
  const [formData, setFormData] = useState({
    studentName: '',
    age: '',
    Mark1: '',
    Mark2: '',
    Mark3: '',
    Mark4: '',
    Mark5: ''
  });

  const [errors, setErrors] = useState({});
  const [showResult, setShowResult] = useState(false);
  const [percentage, setPercentage] = useState(0);
  const [division, setDivision] = useState('');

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

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "studentName") {
      if (!/^[A-Za-z\s]*$/.test(value)) return;
    }

    setFormData(prevData => ({
      ...prevData,
      [name]: value
    }));
  };

  const calculateResult = () => {
    const mark1 = parseInt(formData.Mark1) || 0;
    const mark2 = parseInt(formData.Mark2) || 0;
    const mark3 = parseInt(formData.Mark3) || 0;
    const mark4 = parseInt(formData.Mark4) || 0;
    const mark5 = parseInt(formData.Mark5) || 0;
    
    const totalMarks = mark1 + mark2 + mark3 + mark4 + mark5;
    const calculatedPercentage = (totalMarks / 500) * 100;
    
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
    
    setPercentage(calculatedPercentage.toFixed(2));
    setDivision(calculatedDivision);
    setShowResult(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    try {

      //check form data valide or not before sumition

      const validatedData = studentSchema.parse(formData);
      console.log("Form submitted with data:", validatedData);

      onSubmit(validatedData);
      if (!isEditing) {
        calculateResult();
      } else {
        handleClear();
      }
      setErrors({});
      
    } catch (error) {
      console.error("Form validation error:", error);
      if (error instanceof z.ZodError) {
        const formattedErrors = {};
        error.errors.forEach((err) => {
          formattedErrors[err.path[0]] = err.message;
        });
        setErrors(formattedErrors);
      }
    }
  };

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
            {errors.studentName && (
              <span className="text-red-500 text-xs">{errors.studentName}</span>
            )}
          </div>
          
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
            {errors.age && (
              <span className="text-red-500 text-xs">{errors.age}</span>
            )}
          </div>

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
              {errors[`Mark${num}`] && (
                <span className="text-red-500 text-xs">{errors[`Mark${num}`]}</span>
              )}
            </div>
          ))}
        </div>

        <div className="pt-4 flex gap-2">
          <button
            type="submit"
            className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-2 px-4 rounded"
          >
            {isEditing ? 'Update' : 'Submit'}
          </button>
          
          <button
            type="button"
            onClick={handleClear}
            className="w-full bg-red-400 hover:bg-red-500 text-black font-bold py-2 px-4 rounded"
          >
            Clear
          </button>
          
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
        
        {!isEditing && showResult && (
          <>
            <div className="mt-4 p-2 bg-green-400 text-center rounded">
              <p className="font-bold">{percentage}%</p>
            </div>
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
