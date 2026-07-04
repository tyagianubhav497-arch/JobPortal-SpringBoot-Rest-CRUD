import React, { useEffect, useState } from "react";
import { Typography, TextField, Button, Paper, Box } from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

const initial = {
  postID: "",
  postProfile: "",
  reqExp: 0,
  techStack: [],
  postDesc: "",
};

const Edit = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const currId = location?.state?.id;

  const [form, setForm] = useState(initial);

  useEffect(() => {
    if (!currId) return;

    const fetchJob = async () => {
      try {
        const response = await axios.get(
          `http://localhost:8080/jobPost/${currId}`
        );

        setForm({
          postID: response.data.postID,
          postProfile: response.data.postProfile,
          reqExp: response.data.reqExp,
          techStack: response.data.techStack || [],
          postDesc: response.data.postDesc,
        });
      } catch (error) {
        console.log(error);
      }
    };

    fetchJob();
  }, [currId]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.put("http://localhost:8080/jobPost", form);
      navigate("/");
    } catch (error) {
      console.log(error);
    }
  };

  const handleSkillChange = (e) => {
    const value = e.target.value;

    if (e.target.checked) {
      setForm({
        ...form,
        techStack: [...form.techStack, value],
      });
    } else {
      setForm({
        ...form,
        techStack: form.techStack.filter(
          (skill) => skill !== value
        ),
      });
    }
  };

  const skillSet = [
    "Javascript",
    "Java",
    "Python",
    "Django",
    "Rust",
  ];

  return (
    <Paper sx={{ padding: "2%" }} elevation={3}>
      <Typography
        sx={{ margin: "2% auto" }}
        align="center"
        variant="h5"
      >
        Edit Job Post
      </Typography>

      <form onSubmit={handleSubmit}>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <TextField
            sx={{ width: "50%", margin: "1%" }}
            label="Post ID"
            value={form.postID}
            disabled
          />

          <TextField
            sx={{ width: "50%", margin: "1%" }}
            label="Job Profile"
            value={form.postProfile}
            onChange={(e) =>
              setForm({
                ...form,
                postProfile: e.target.value,
              })
            }
          />

          <TextField
            sx={{ width: "50%", margin: "1%" }}
            type="number"
            label="Experience"
            value={form.reqExp}
            onChange={(e) =>
              setForm({
                ...form,
                reqExp: e.target.value,
              })
            }
          />

          <TextField
            sx={{ width: "50%", margin: "1%" }}
            multiline
            rows={4}
            label="Job Description"
            value={form.postDesc}
            onChange={(e) =>
              setForm({
                ...form,
                postDesc: e.target.value,
              })
            }
          />

          <Box sx={{ marginTop: "20px" }}>
            <Typography variant="h6">
              Required Skills
            </Typography>

            {skillSet.map((skill, index) => (
              <div key={index}>
                <input
                  type="checkbox"
                  value={skill}
                  checked={form.techStack.includes(skill)}
                  onChange={handleSkillChange}
                />
                <label>{skill}</label>
              </div>
            ))}
          </Box>

          <Button
            sx={{ marginTop: "20px" }}
            variant="contained"
            type="submit"
          >
            Update Job
          </Button>
        </Box>
      </form>
    </Paper>
  );
};

export default Edit;