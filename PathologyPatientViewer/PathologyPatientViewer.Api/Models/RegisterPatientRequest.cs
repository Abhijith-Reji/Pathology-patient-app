using System;
using System.ComponentModel.DataAnnotations;

namespace PathologyPatientViewer.Api.Models
{
    public class RegisterPatientRequest
    {
        [Required, StringLength(100)]
        public string FirstName { get; set; }
        [Required, StringLength(100)]
        public string LastName { get; set; }
        [Required]
        public DateTime DateOfBirth { get; set; }
    }
}