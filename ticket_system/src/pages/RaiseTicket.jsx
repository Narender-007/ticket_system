import React, { useState, useEffect } from "react";
import { useFormik } from "formik";
import Select from "react-select";



const projectOptions = [{ value: "onehub", label: "One Hub" },{ value: "scm", label: "SCM" },];

// const moduleOptions = 
// [
//   { value: "Medical Services", label: "Medical Services" },
//   { value: "Non Medical", label: "Non Medical" },
// ];





const priorityOptions = [
  { value: "high", label: "High" },
  { value: "medium", label: "Medium" },
  { value: "low", label: "Low" },
];


function RaiseTicket() {
  const [channels, setChannels] = useState([]);
  const [subChannels, setSubChannels] = useState([]);
  const [moduleOptions, setmoduleOptions]  = useState([])
  const [projectOptions, setprojectOptions]  = useState([])
  const [tickets, setTickets] = useState([])
  

  
  
    function getProjects(){
      fetch("http://localhost:8000/projects/", {
        headers: {
          "Authorization": `Bearer ${localStorage.getItem("token")}`,
        },
      }).then(res => res.json())
      .then(response => setprojectOptions(Array.isArray(response) ? response : []))

      console.log("projectOptions:", "projectOptions",projectOptions)
    }
    
    const handleSelectClick = () => {
      getProjects(); // load dropdown data
    };

  function getChannel(){
    
    
      fetch("http://localhost:8000/channels/", {
            headers: {
              "Authorization": `Bearer ${localStorage.getItem("token")}`,
            },
          }).then(res => res.json())
          .then(response => setChannels(Array.isArray(response) ? response : []))
      ; // ✅ runs once
      console.log("channels:", "setchannesl",channels)
  
  }
  
function fetchProjectDetails(service_type_id){
   fetch(`http://localhost:8000/services/projects/${service_type_id}`, {
          method: "GET",
          headers: {
            "Authorization": `Bearer ${localStorage.getItem("token")}`,
          },
        }).then(res => res.json())
        .then(response => setmoduleOptions(response) );
        console.log("moduleOptions:", "moduleOptions",moduleOptions)
      ; // ✅ runs once
    console.log("moduleOptions:", "moduleOptions",moduleOptions)
}
    
function getSubChannel(channel_id){
  
      fetch(`http://localhost:8000/sub_channel/projects/${channel_id}`,
        {
          method: "GET",
          headers: {
            "content-type":"application/json",
            "Authorization":`Bearer ${localStorage.getItem("token")}`
          }
        }
      ).then(res => res.json())
      .then(response => setSubChannels(response) );
      console.log("subchannels",subChannels)

}
  

  // const channelOptions = 
  // [
  //   { value: "Furniture", label: "Furniture" },
  //   { value: "IT applications", label: "IT applications" },
  // ];

  const formik = useFormik({
    initialValues: {
      project: null,
      service_type: null,
      channel_type: null,
      sub_channel: null,
      priority: null,
      userPhonenumber: "",
      description: "",
      tickerAttachements: null,
    },
    onSubmit: (values) => {
      console.log("ggggggg",values);
      fetch("http://localhost:8000/tickets",
        {
          method: "POST",
          headers: {
            "content-type":"application/json",
            "Authorization": `Bearer ${localStorage.getItem("token")}`
          },
          body: JSON.stringify(values)
        },
      ).then(res => res.json())
      .then(response => Array.isArray(setTickets(response)) ? response : [])
      
    },
  });

  return (
    <div className="min-h-screen bg-white p-6 rounded shadow">

      <h2 className="text-xl font-semibold mb-6">🎫 Raise New Ticket</h2>

      <form
        onSubmit={formik.handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-5"
      >

        {/* Project */}
        <div>
          <label className="block mb-1 font-medium">Project</label>
          <Select
            options={projectOptions}
            getOptionLabel={(option) => option.name}
            getOptionValue={(option) => option.id}
            value={projectOptions.find(
              (p) => p.id === formik.values.id
            )}
            onMenuOpen={handleSelectClick}   // 👈 SELECT CLICK
            onChange={(option) =>{
              formik.setFieldValue("project", option.id)
              fetchProjectDetails(option.id);
            }
            }
            placeholder="Select Project"

          />
        </div>

        {/* Module */}
        <div>
          <label className="block mb-1 font-medium">Service Type</label>
          <Select
            options={moduleOptions}
            getOptionLabel={(options) => options.name}
            getOptionValue={(options) => options.id}
            value={moduleOptions.find(
              service => service.id === formik.values.id
            )}
            onChange={(options) => {
              formik.setFieldValue("service_type", options.id)
              getChannel()
            }}
            placeholder="Select Service Type"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Select Channel</label>
          <Select
            options={channels}
            getOptionLabel={(optionsChannel) => optionsChannel.name}
            getOptionValue={(optionsChannel) => optionsChannel.id}
            value={channels.find(
              channelss => channelss.id === formik.values.id
            )}
            onChange={(optionsChannel) => {
              formik.setFieldValue("channel_type", optionsChannel.id)
              getSubChannel(optionsChannel.id)
            }}
            placeholder="Select Service Type"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Select Sub Channel</label>
          <Select
            options={subChannels}
            getOptionLabel={(optionsubchannle) => optionsubchannle.name}
            getOptionValue={(optionsubchannle) => optionsubchannle.id}
            value={subChannels.find(
              schannels => schannels.id === formik.values.id

            )}
            onChange={(optionsubchannle) => 
              formik.setFieldValue("sub_channel", optionsubchannle.id
              )}
            placeholder="Select Service Type"
          />
        </div>

        {/* Priority */}
        <div>
          <label className="block mb-1 font-medium">Priority</label>
          <Select
            options={priorityOptions}
            value={priorityOptions.find( priority => priority.value === formik.values.value )}
            onChange={(value) => formik.setFieldValue("priority", value.label)}
            placeholder="Select Priority"
          />
        </div>

        {/* Mobile Number */}
        <div>
          <label className="block mb-1 font-medium">Mobile Number</label>
          <input
            type="number"
            name="userPhonenumber"
            onChange={formik.handleChange}
            value={formik.values.mobile}
            placeholder="Enter mobile number"
            className="w-full border p-2 rounded"
          />
        </div>

        {/* Description */}
        <div className="md:col-span-2">
          <label className="block mb-1 font-medium">Description</label>
          <textarea
            name="description"
            rows="4"
            onChange={formik.handleChange}
            value={formik.values.description}
            className="w-full border p-2 rounded"
            placeholder="Describe your issue"
          />
        </div>

        {/* Attachments */}
        <div className="md:col-span-2">
          <label className="block mb-1 font-medium">Attachments</label>
          <input
            type="file"
            onChange={(e) =>
              formik.setFieldValue("tickerAttachements", e.target.files[0])
            }
            className="w-full border p-2 rounded"
          />
        </div>

        {/* Submit */}
        <div className="md:col-span-2 ">
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded"
          >
            Submit
          </button>
        </div>

      </form>
    </div>
  );
}

export default RaiseTicket;
