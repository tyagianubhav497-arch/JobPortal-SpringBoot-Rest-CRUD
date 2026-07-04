import React, { useState } from "react";
import axios from "axios";
import {
  Typography,
  TextField,
  Button,
  Paper,
  Box,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

const initial = {
  postID: "",
  postProfile: "",
  reqExp: 0,
  techStack: [],
  postDesc: "",
};

const Create = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState(initial);

  const skillSet = [
    { name: "Javascript" },
    { name: "Java" },
    { name: "Python" },
    { name: "Django" },
    { name: "Rust" },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();

    axios
      .post("http://localhost:8080/jobPost", form)
      .then((resp) => {
        console.log(resp.data);
        navigate("/");
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const handleChange = (e) => {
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

  return (
    <Paper sx={{ padding: "1%" }} elevation={0}>
      <Typography sx={{ margin: "3% auto" }} align="center" variant="h5">
        Create New Post
      </Typography>

      <form autoComplete="off" noValidate onSubmit={handleSubmit}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            flexDirection: "column",
          }}
        >
          <TextField
            min="0"
            type="number"
            sx={{ width: "50%", margin: "2% auto" }}
            onChange={(e) =>
              setForm({ ...form, postID: e.target.value })
            }
            label="Enter your Post ID"
            variant="outlined"
            value={form.postID}
          />

          <TextField
            sx={{ width: "50%", margin: "2% auto" }}
            required
            onChange={(e) =>
              setForm({
                ...form,
                postProfile: e.target.value,
              })
            }
            label="Job Profile"
            variant="outlined"
            value={form.postProfile}
          />

          <TextField
            min="0"
            type="number"
            sx={{ width: "50%", margin: "2% auto" }}
            required
            onChange={(e) =>
              setForm({
                ...form,
                reqExp: e.target.value,
              })
            }
            label="Years of Experience"
            variant="outlined"
            value={form.reqExp}
          />

          <TextField
            sx={{ width: "50%", margin: "2% auto" }}
            required
            multiline
            rows={4}
            onChange={(e) =>
              setForm({
                ...form,
                postDesc: e.target.value,
              })
            }
            label="Job Description"
            variant="outlined"
            value={form.postDesc}
          />

          <Box sx={{ margin: "1% auto" }}>
            <h3>Please mention required skills</h3>

            <ul>
              {skillSet.map(({ name }, index) => (
                <li key={index}>
                  <input
                    type="checkbox"
                    id={`custom-checkbox-${index}`}
                    value={name}
                    checked={form.techStack.includes(name)}
                    onChange={handleChange}
                  />
                  <label htmlFor={`custom-checkbox-${index}`}>
                    {name}
                  </label>
                </li>
              ))}
            </ul>
          </Box>

          <Button
            sx={{ width: "50%", margin: "2% auto" }}
            variant="contained"
            type="submit"
          >
            Submit
          </Button>
        </Box>
      </form>
    </Paper>
  );
};

export default Create;