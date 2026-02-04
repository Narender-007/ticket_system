import { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import Input from "../lib/Input";

const ITEMS_PER_PAGE = 5;

function TicketSubChannels() {

  /* ---------- STATE ---------- */
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [isEdit , setIsEdit] = useState(false);
  const [channels , setChannels] = useState(false);
  const [subChannels, setSubChannels] = useState([])
  const [selectedSubaChannels, setSelectedSubaChannels] = useState([]);
  //const [channels , setIsEdit] = useState(false);


  //   { subchannel: "Email Support", channel: "Email" },
  //   { subchannel: "Phone Support", channel: "Call" },
  //   { subchannel: "WhatsApp Support", channel: "Chat" },
  //   { subchannel: "Live Chat", channel: "Chat" },
  //   { subchannel: "Telegram", channel: "Social" },
  //   { subchannel: "Twitter", channel: "Social" },
  // ]);

  // write get the sub channel api details from the api and set it to the subChannels state using useEffect hook.
  /* ---------- EFFECTS ---------- */
// get channels from here


// const user = { name: "A", age: 20 }

// const updatedUser = { ...user, agi: 21, names: "b" }

// console.log(updatedUser,"dicts objectsss"); // { name: "A", age: 21 }

// const nums = [1, 2, 3]
// const newNums = [...nums, 4,6,7,8,9,0]
// console.log(newNums,"list array list"); // [1, 2, 3, 4]


// const numsob = [1, 2, 3]
// const newNumsob = [...numsob, 4]
// console.log(newNums,"list array list"); // [1, 2, 3, 4]

// const userarry = [{ name: "A", age: 20 }]

// const updatedUserarry = [ ...userarry, {age: 21,name:"B"},78,54,79]

// const userarryeee = { name: "YY", age: 27 }
// updatedUserarry.push(userarryeee)
// console.log(updatedUserarry,"dicts arrays"); // { name: "A", age: 21 }

// console.log(updatedUserarry,"dicts arrays pusg"); // { name: "A", age: 21 }
// const filteredArray = updatedUserarry.filter(item => item.name !== "B" && item.age !== 20)
// console.log(filteredArray,"filteredArray arrays pusg"); // { name: "A", age: 21 }


// const formattedIds = filteredArray.map(item => {
//   if (item.age >21){
//     return ({
//       "userAge":item.age,
//       "userName":`${item.name} ` +"  "+`${item.age}`
//     })
//   }
//   else{
//     return ({
//       "userAge":"age is not defifned",
//       "userName":"name is not defined"
//     })
//   }
// }
  
  
// )
// console.log(formattedIds,"formattedIds aaaa"); // { name: "A", age: 21 }

  useEffect(() => {
    
    fetch("http://localhost:8000/channels/", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
      .then(res => res.json())
      .then(data => setChannels(Array.isArray(data) ? data : []))
      .catch(err => console.error(err));
  }, []);


  useEffect(() => {
    
    fetch("http://localhost:8000/sub_channel/", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${localStorage.getItem("token")}`,
      },
    })
      .then((response) => response.json())
      .then((data) => setSubChannels(data))
      .catch((error) => console.error("Error fetching sub channels:", error));
  }, []);
    console.log("Sub Channels:", subChannels);

    
    //  write the create subchannel api call here

  /* ---------- FORM (HOOK SAFE) ---------- */
  const formik = useFormik({
    
    enableReinitialize: true,
    initialValues: {
      name: selectedSubaChannels?.name || "",
      channel_type_id: selectedSubaChannels?.channel_type_id || "",
    },
    
    validationSchema: Yup.object({
      name: Yup.string().required("Sub Channel is required"),
      channel_type_id: Yup.string().required("Channel is required"),
    }),
    
    onSubmit: async (values, { resetForm }) => {

      let response;
      console.log("Form Values:", values);
      // api call here post and update method 
      if (isEdit && selectedSubaChannels?.id) {
        // 🔹 UPDATE SUB CHANNEL
        response = await fetch(`http://localhost:8000/sub_channel/${selectedSubaChannels.id}`, {
          method: "PUT",
          headers: {
            "content-Type": "application/json",
            "Authorization": `Bearer ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify(values),
        });
        console.log("Response:", response);

      }
      // 🔹 ADD SUB CHANNEL
      else{
        response = await fetch("http://localhost:8000/sub_channel/", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify({
            name: values.name,
            channel_type_id: values.channel_type_id,
          }),
        })
        if (!response.ok) {
          console.error("Failed to create sub channel");
          return;
        }
      }
      if (!response.ok) throw new Error();
      const data = await response.json();
      console.log("Sub Channel saved:", data);
      // Update local state
      if (isEdit) {
        setSubChannels(prev => prev.map(item => item.id === data.id ? data : item));
      }
      else {
        setSubChannels(prev => [...prev, data]);
      }
      setOpen(false);
      resetForm();
      setIsEdit(false);
      selectedSubaChannels(null);



    }
  });

  const handleDelete = async (id) => {
    try {
      const response = await fetch(`http://localhost:8000/sub_channel/${id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("token")}`,
        },
      });
      if (!response.ok) throw new Error("Failed to delete sub channel");
      alert("Sub channel deleted successfully!");
      const data = await response.json();
      setSubChannels(prev => [data, ...prev]);
    } catch (error) {
      console.error(error);
      alert("Failed to delete sub channel. Please try again.");
    }
  }


  const getChannelName = (channelId) => {
    console.log("Channels:", channels, "Channel ID:", channelId);
    const channels_name = channels.find(cat => cat.id === channelId);
    return channels_name ? channels_name.name : "-";
  }

  /* ---------- PAGINATION ---------- */
  const safeSubCategories = Array.isArray(subChannels) ? subChannels : [];
  const totalPages = Math.ceil(subChannels.length / ITEMS_PER_PAGE);
  const startIndex = (page - 1) * ITEMS_PER_PAGE;
  const pageData = safeSubCategories.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  return (
    <div className="max-w-6xl mx-auto">

      {/* HEADER */}
      <div className="bg-white p-4  shadow flex justify-between items-center">
        <h2 className="text-xl font-semibold">
          Ticket Sub Channels
        </h2>

        <button
          onClick={() => setOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
        >
          { isEdit ? " Edit Sub Channel" : "+ Add Sub Channel"}
        </button>
      </div>

      {/* TABLE */}
      <div className="bg-white  shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-sm">
            <thead className="bg-gray-100 text-gray-600">
              <tr>
                <th className="p-3 text-left">S.No</th>
                <th className="p-3 text-left">Sub Channel</th>
                <th className="p-3 text-left">Channel</th>
                <th className="p-3 text-left">Status</th>
                <th className="p-3 text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {pageData.length === 0 ? (
                <tr>
                  <td colSpan="4" className="p-6 text-center text-gray-500">
                    No sub channels available
                  </td>
                </tr>
              ) : (
                pageData.map((item, index) => (
                  <tr
                    key={index}
                    className="border-b hover:bg-gray-50"
                  >
                    <td className="p-3">
                      {startIndex + index + 1}
                    </td>
                    <td className="p-3 font-medium">
                      {item.name}
                    </td>
                    <td className="p-3">
                      {getChannelName(item.channel_type_id)}
                    </td>
                    <td className="p-3">
                      {item.status === "active" ? ( 
                        <span className="text-green-600 font-semibold">{item.status}</span>
                      ) : ( 
                        <span className="text-red-600 font-semibold">{item.status}</span>
                      )}
                      
                    </td>
                    <td className="p-3 text-center space-x-3">
                      <button className="text-blue-600 hover:underline"
                      onClick={() =>{
                        setIsEdit(true);
                        setSelectedSubaChannels(item);
                        setOpen(true);
                      }
                      }
                      >
                        Edit
                      </button>
                      <button className="text-red-600 hover:underline"
                      onClick={() => {
                      handleDelete(item.id)
                      }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* PAGINATION */}
        <div className="flex justify-between items-center p-4 border-t">
          <span className="text-sm text-gray-500">
            Page {page} of {totalPages || 1}
          </span>

          <div className="space-x-2">
            <button
              disabled={page === 1}
              onClick={() => setPage(p => p - 1)}
              className="px-3 py-1 border rounded disabled:opacity-50"
            >
              Prev
            </button>

            <button
              disabled={page === totalPages || totalPages === 0}
              onClick={() => setPage(p => p + 1)}
              className="px-3 py-1 border rounded disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* ADD SUB CHANNEL MODAL */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">

          <div className="bg-white w-full max-w-md rounded-lg shadow p-6">

            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">
               { isEdit ? " Update Sub Channel" : "Add Sub Channel"}
              </h3>
              <button
                onClick={() => setOpen(false)}
                className="text-xl"
              >
                ✕
              </button>
            </div>

            <form onSubmit={formik.handleSubmit} className="space-y-4">

              <Input
                label="Sub Channel"
                name="name"
                placeholder="Enter sub channel"
                formik={formik}
              />

              <div>
                <label className="block text-sm font-medium mb-1">
                 Channel
                </label>

                <select
                  name="channel_type_id"
                  value={formik.values.channel_type_id}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  className="w-full border rounded px-3 py-2"
                >
                  <option value="">Select Channel</option>

                  {channels.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>

                {formik.touched.channel_type_id && formik.errors.channel_type_id && (
                  <p className="text-red-500 text-sm">{formik.errors.channel_type_id}</p>
                )}
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="px-4 py-2 border rounded"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="bg-blue-600 text-white px-6 py-2 rounded"
                >
                  {isEdit ? "Update" : "Save"}
                </button>
              </div>

            </form>

          </div>
        </div>
      )}
    </div>

  );
}



export default TicketSubChannels;
