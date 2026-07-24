document.addEventListener('DOMContentLoaded', function() {
            M.Sidenav.init(document.querySelectorAll('.sidenav'));
            M.FormSelect.init(document.querySelectorAll('select'));
            M.CharacterCounter.init(document.querySelectorAll('textarea'));
            M.FloatingActionButton.init(document.querySelectorAll('.fixed-action-btn'));
        });

        function enviarFormulario() {
            const nombre = document.getElementById('first_name').value;
            if(nombre) {
                M.toast({html: `¡Gracias ${nombre}! Tu solicitud ha sido registrada correctamente.`, classes: 'rounded green darken-2'});
                document.getElementById('contactForm').reset();
            }
        }