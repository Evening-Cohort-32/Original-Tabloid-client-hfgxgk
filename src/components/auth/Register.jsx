import { useState } from "react"
import { Button, FormFeedback, FormGroup, Input, Label } from "reactstrap"
import { register } from "../../services/authService.js"
import { useNavigate } from "react-router-dom"

export const Register = ({ setLoggedInUser }) => {
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [userName, setUserName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")

  const [passwordMismatch, setPasswordMismatch] = useState()
  const [registrationFailure, setRegistrationFailure] = useState(false)
  const [error, setError] = useState({})
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (password !== confirmPassword) {
      setPasswordMismatch(true)
    } else {
      const newUser = {
        firstName,
        lastName,
        userName,
        email,
        password
      }
      register(newUser).then((user) => {
        if (user.errors) {
          setError(user.errors)
        } else {
          if (user) {
            setLoggedInUser(user)
            navigate("/")
          } else {
            setRegistrationFailure(true)
          }
        }
      })
    }
  }

  return (
    <div className="container">
      <h3>Sign Up</h3>
      <FormGroup>
        <Label>First Name: </Label>
        <Input
          type="text"
          value={firstName}
          onChange={(e) => {
            setFirstName(e.target.value)
          }}
        />
      </FormGroup>
      <FormGroup>
        <Label>Last Name: </Label>
        <Input
          type="text"
          value={lastName}
          onChange={(e) => {
            setLastName(e.target.value)
          }}
        />
      </FormGroup>
      <FormGroup>
        <Label>Username: </Label>
        <Input
          type="text"
          value={userName}
          onChange={(e) => {
            setUserName(e.target.value)
          }}
        />
      </FormGroup>
      <FormGroup>
        <Label>Email: </Label>
        <Input
          type="text"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
          }}
        />
      </FormGroup>
      <FormGroup>
        <Label>Password</Label>
        <Input
          invalid={passwordMismatch}
          type="password"
          value={password}
          onChange={(e) => {
            setPasswordMismatch(false)
            setPassword(e.target.value)
          }}
        />
      </FormGroup>
      <FormGroup>
        <Label> Confirm Password</Label>
        <Input
          invalid={passwordMismatch}
          type="password"
          value={confirmPassword}
          onChange={(e) => {
            setPasswordMismatch(false)
            setConfirmPassword(e.target.value)
          }}
        />
        <FormFeedback>Passwords do not match!</FormFeedback>
      </FormGroup>

      <Button color="primary" onClick={(e) => handleSubmit(e)}>
        Register
      </Button>
    </div>
  )
}
