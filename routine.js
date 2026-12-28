(function () {
  var routines = {
    curly: [
      ['Shampoo', 'Wash gently.'],
      ['Conditioner', 'Work through the ends, detangle, then rinse.'],
      ['Leave-In Conditioner', 'Apply to damp hair to keep it soft.'],
      ['Curl Cream', 'Scrunch in from ends to roots, then air dry or diffuse.']
    ],
    straight: [
      ['Shampoo', 'Wash gently.'],
      ['Conditioner', 'Smooth through the ends, then rinse.'],
      ['Leave-In Conditioner', 'Use a little on damp hair so it stays soft.'],
      ['Sea Salt Spray', 'Lightly mist, then blow dry downward with a brush.'],
      ['Texture Powder', 'On dry hair, tap a little into the roots.'],
      ['Clay', 'Warm a tiny amount in your hands for a matte hold and shape.'],
      ['Pomade', 'Optional: smooth a tiny bit over the ends for a soft shine.']
    ]
  };

  var box = document.createElement('section');
  box.id = 'routine';
  box.style.cssText = 'max-width:600px;margin:40px auto;padding:24px 16px;background:#111;color:#eee;border:1px solid #c9a24b;border-radius:16px;font-family:inherit;text-align:center';
  box.innerHTML = '<h2 style="color:#c9a24b;margin:0 0 16px">Find your routine</h2>' +
    '<button type="button" data-r="curly">Curly</button> ' +
    '<button type="button" data-r="straight">Straighter</button>' +
    '<ol style="text-align:left;line-height:1.5;padding-left:22px"></ol>';

  var list = box.querySelector('ol');
  var buttons = box.querySelectorAll('button');

  function show(key) {
    list.innerHTML = routines[key].map(function (s) {
      return '<li style="margin:12px 0"><strong style="color:#c9a24b">' + s[0] + '</strong><br>' + s[1] + '</li>';
    }).join('');
    buttons.forEach(function (b) {
      var on = b.getAttribute('data-r') === key;
      b.style.cssText = 'padding:10px 22px;border-radius:30px;border:1px solid #c9a24b;cursor:pointer;background:' +
        (on ? '#c9a24b' : 'transparent') + ';color:' + (on ? '#111' : '#c9a24b');
    });
  }

  buttons.forEach(function (b) {
    b.addEventListener('click', function () { show(b.getAttribute('data-r')); });
  });

  var footer = document.querySelector('footer');
  if (footer) footer.parentNode.insertBefore(box, footer);
  else document.body.appendChild(box);
  show('curly');
})();
