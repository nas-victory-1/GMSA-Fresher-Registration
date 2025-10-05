import React from "react";
type RegistrationForm = {
  firstName: string;
  middleName?: string;
  lastName: string;
  gender: string;
  referenceNumber: number;
  nationality: string;
  collegeName: string;
  programOfStudy: string;
  whatsappContact: number;
  otherContact?: number;
  hallHostel: string;
  roomNumber: string;
};

const RegistrationForm: React.FC = () => {
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    const formattedData: RegistrationForm = {
      ...data,
      referenceNumber: Number(data.referenceNumber),
      whatsappContact: Number(data.whatsappContact),
      otherContact: data.otherContact ? Number(data.otherContact) : undefined,
    } as RegistrationForm;

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/user/register`,
        {
          method: "POST",
          headers: {
            "Content-type": "application/json",
          },
          body: JSON.stringify(formattedData),
        }
      );

      if (response.ok) {
        alert("Registration was successful");
        e.currentTarget.reset();
      } else {
        const error = await response.json();
        alert(error.message || "Something went wrong, try again later.");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("Network error. Please try again later");
    }
  };

  return (
    <div className="text-[#138A2F] max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-6 md:p-8">
      <form onSubmit={handleSubmit}>
        <div className="grid md:grid-cols-2 gap-4 md:gap-6">
          <div className="md:col-span-2">
            <h1>Registration Form - Please Enter Accurate Details</h1>
          </div>

          <div>
            <label className="block mb-2">First Name</label>
            <input
              type="text"
              name="firstName"
              required
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none text-black focus:ring-2 focus:ring-green-500"
            />
          </div>
          <div>
            <label className="block mb-2">Middle Name (Optional)</label>
            <input
              type="text"
              name="middleName"
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none text-black focus:ring-2 focus:ring-green-500"
            />
          </div>
          <div>
            <label className="block mb-2">Last Name</label>
            <input
              required
              type="text"
              name="lastName"
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none text-black focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div>
            <label className="block mb-2">Gender</label>
            <div className="flex gap-4">
              <label className="flex items-center gap-2">
                <input type="radio" name="gender" value="male" />
                <span>Male</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="radio" name="gender" value="female" />
                <span>Female</span>
              </label>
            </div>
          </div>

          <div>
            <label className="block mb-2">Reference Number</label>
            <input
              required
              type="text"
              name="referenceNumber"
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none text-black focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div>
            <label className="block mb-2">Nationality</label>
            <input
              required
              type="text"
              name="nationality"
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none text-black focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div>
            <label className="block mb-2">College Name</label>
            <select
              required
              name="collegeName"
              id="collegeName"
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none text-black focus:ring-2 focus:ring-green-500"
              defaultValue=""
            >
              <option value="">Select a college</option>
              <option value="cos">College of Science</option>
              <option value="coe">College of Engineering</option>
              <option value="canr">
                College of Agriculture & Natural Resources
              </option>
              <option value="cabe">College of Art and Built Environment</option>
              <option value="cohs">College of Health Sciences</option>
              <option value="cohss">
                College of Humanities & Social Sciences
              </option>
            </select>
          </div>

          <div>
            <label className="block mb-2">Program of study</label>
            <input
              required
              type="text"
              name="programOfStudy"
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none text-black focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div>
            <label className="block mb-2">Whatsapp Number</label>
            <input
              required
              type="text"
              name="whatsappContact"
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none text-black focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div>
            <label className="block mb-2">Other number (Optional)</label>
            <input
              type="text"
              name="otherContact"
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none text-black focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div>
            <label className="block mb-2">Hostel/Hall</label>
            <input
              required
              type="text"
              name="hallHostel"
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none text-black focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div>
            <label className="block mb-2">Room Number</label>
            <input
              required
              type="text"
              name="roomNumber"
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none text-black focus:ring-2 focus:ring-green-500"
            />
          </div>
        </div>
        <input
          type="submit"
          className="w-full bg-[#138A2F] text-white py-3 rounded-2xl mt-6 cursor-pointer hover:bg-green-700"
        />
      </form>
    </div>
  );
};

export default RegistrationForm;
