import React from 'react';

const Form = () => {
    const handel = (e) => {
        e.preventDefault()
        console.log(e.target.name.value);
        console.log(e.target.email.value);
        console.log(e.target.division.value)


    }
    return (
      <div>
        <form onSubmit={handel}>
          <input type="text" name="name" />
          <br></br>
          <input type="submit" value="submit" />
          <br></br>
          <input type="email" name="email" />
          <select name="division" id="division">
            <option name="division">select</option>
            <option name="division">dhaka</option>
            <option name="division">khulna</option>
          </select>
        </form>
      </div>
    )
};

export default Form;