using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Web;

namespace PathologyPatientViewer.Api.Models
{
    public class Patient
    {
        public int PatientId { get; set; }
        
        [Required, StringLength(100)]
        public string FirstName { get; set; }

        [Required, StringLength(100)]
        public string LastName { get; set; }
        public DateTime DateOfBirth { get; set; }
    }
}