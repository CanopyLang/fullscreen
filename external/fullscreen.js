// Canopy Fullscreen FFI — Fullscreen API bindings
//
// Imported in Fullscreen.can via:
//   foreign import javascript "external/fullscreen.js" as FullscreenFFI


// ============================================================================
// VENDOR PREFIX NORMALIZATION
// ============================================================================

/**
 * Get the appropriate requestFullscreen method name for this browser.
 * @returns {string|null} Method name or null if not supported
 */
function _Fullscreen_getRequestMethod()
{
	var el = document.documentElement;
	if (el.requestFullscreen) return 'requestFullscreen';
	if (el.webkitRequestFullscreen) return 'webkitRequestFullscreen';
	return null;
}

/**
 * Get the appropriate exitFullscreen method name for this browser.
 * @returns {string|null} Method name or null if not supported
 */
function _Fullscreen_getExitMethod()
{
	if (document.exitFullscreen) return 'exitFullscreen';
	if (document.webkitExitFullscreen) return 'webkitExitFullscreen';
	return null;
}

/**
 * Get the current fullscreen element, handling vendor prefixes.
 * @returns {Element|null} The fullscreen element or null
 */
function _Fullscreen_getFullscreenElement()
{
	return document.fullscreenElement
		|| document.webkitFullscreenElement
		|| null;
}

/**
 * Check if fullscreen is enabled, handling vendor prefixes.
 * @returns {boolean} Whether fullscreen is supported
 */
function _Fullscreen_isEnabled()
{
	return !!(document.fullscreenEnabled || document.webkitFullscreenEnabled);
}


// ============================================================================
// TYPE CONSTRUCTORS
// ============================================================================

/** Active state constructor */
function _Fullscreen_active(elementId)
{
	return __canopy_debug ? { $: 'Active', a: elementId } : { $: 0, a: elementId };
}

/** Inactive state constructor */
var _Fullscreen_inactive = __canopy_debug ? { $: 'Inactive' } : { $: 1 };


// ============================================================================
// TASKS (used by effect manager commands)
// ============================================================================

/**
 * Request fullscreen on an element identified by ID.
 * Returns a Task that resolves with Ok () on success or Err message on failure.
 * @canopy-type String -> String -> Task Never (Result String ())
 * @name requestFullscreen
 */
var requestFullscreen = F2(function(elementId, navUI)
{
	return _Scheduler_binding(function(callback)
	{
		var ok = __canopy_debug ? { $: 'Ok', a: _Utils_Tuple0 } : { $: 0, a: _Utils_Tuple0 };
		function err(msg) {
			return __canopy_debug ? { $: 'Err', a: msg } : { $: 1, a: msg };
		}

		var el = document.getElementById(elementId);
		if (!el)
		{
			callback(_Scheduler_succeed(err('Element not found: ' + elementId)));
			return;
		}
		var method = _Fullscreen_getRequestMethod();
		if (!method)
		{
			callback(_Scheduler_succeed(err('Fullscreen API not available')));
			return;
		}
		var options = {};
		if (navUI === 'show') options.navigationUI = 'show';
		else if (navUI === 'hide') options.navigationUI = 'hide';
		else options.navigationUI = 'auto';
		try
		{
			var promise = el[method](options);
			if (promise && promise.then)
			{
				promise.then(function() {
					callback(_Scheduler_succeed(ok));
				}).catch(function(e) {
					callback(_Scheduler_succeed(err(e && e.message ? e.message : 'Fullscreen request denied')));
				});
			}
			else
			{
				callback(_Scheduler_succeed(ok));
			}
		}
		catch(e)
		{
			callback(_Scheduler_succeed(err(e && e.message ? e.message : 'Fullscreen error')));
		}
	});
});

/**
 * Exit fullscreen mode.
 * @canopy-type Task Never ()
 * @name exitFullscreen
 */
var exitFullscreen = _Scheduler_binding(function(callback)
{
	var exitMethod = _Fullscreen_getExitMethod();
	if (exitMethod && _Fullscreen_getFullscreenElement())
	{
		try
		{
			var promise = document[exitMethod]();
			if (promise && promise.then)
			{
				promise.then(function() {
					callback(_Scheduler_succeed(_Utils_Tuple0));
				}).catch(function() {
					callback(_Scheduler_succeed(_Utils_Tuple0));
				});
			}
			else
			{
				callback(_Scheduler_succeed(_Utils_Tuple0));
			}
		}
		catch(e)
		{
			callback(_Scheduler_succeed(_Utils_Tuple0));
		}
	}
	else
	{
		callback(_Scheduler_succeed(_Utils_Tuple0));
	}
});

/**
 * Toggle fullscreen for the element with the given ID.
 * @canopy-type String -> Task Never ()
 * @name toggleFullscreen
 */
function toggleFullscreen(elementId)
{
	return _Scheduler_binding(function(callback)
	{
		if (_Fullscreen_getFullscreenElement())
		{
			var exitMethod = _Fullscreen_getExitMethod();
			if (exitMethod)
			{
				try
				{
					var promise = document[exitMethod]();
					if (promise && promise.then)
					{
						promise.then(function() {
							callback(_Scheduler_succeed(_Utils_Tuple0));
						}).catch(function() {
							callback(_Scheduler_succeed(_Utils_Tuple0));
						});
					}
					else
					{
						callback(_Scheduler_succeed(_Utils_Tuple0));
					}
				}
				catch(e)
				{
					callback(_Scheduler_succeed(_Utils_Tuple0));
				}
			}
			else
			{
				callback(_Scheduler_succeed(_Utils_Tuple0));
			}
		}
		else
		{
			var el = document.getElementById(elementId);
			if (!el)
			{
				callback(_Scheduler_succeed(_Utils_Tuple0));
				return;
			}
			var method = _Fullscreen_getRequestMethod();
			if (!method)
			{
				callback(_Scheduler_succeed(_Utils_Tuple0));
				return;
			}
			try
			{
				var promise = el[method]({ navigationUI: 'auto' });
				if (promise && promise.then)
				{
					promise.then(function() {
						callback(_Scheduler_succeed(_Utils_Tuple0));
					}).catch(function() {
						callback(_Scheduler_succeed(_Utils_Tuple0));
					});
				}
				else
				{
					callback(_Scheduler_succeed(_Utils_Tuple0));
				}
			}
			catch(e)
			{
				callback(_Scheduler_succeed(_Utils_Tuple0));
			}
		}
	});
}


// ============================================================================
// STATE QUERIES
// ============================================================================

/**
 * Check if fullscreen is currently active.
 * @canopy-type Task Never State
 * @name getFullscreenState
 */
var getFullscreenState = _Scheduler_binding(function(callback)
{
	var el = _Fullscreen_getFullscreenElement();
	if (el)
	{
		callback(_Scheduler_succeed(_Fullscreen_active(el.id || '')));
	}
	else
	{
		callback(_Scheduler_succeed(_Fullscreen_inactive));
	}
});

/**
 * Check if the Fullscreen API is supported.
 * @canopy-type Task Never Bool
 * @name getIsSupported
 */
var getIsSupported = _Scheduler_binding(function(callback)
{
	callback(_Scheduler_succeed(_Fullscreen_isEnabled()));
});

/**
 * Check if the Fullscreen API is available.
 *
 * @canopy-type () -> Task Never Capability.Available
 * @name isAvailable
 */
var isAvailable = function(_unit) {
	return _Scheduler_binding(function(callback) {
		try {
			if (document.fullscreenEnabled) {
				callback(_Scheduler_succeed({ $: 'Supported' }));
			} else if (document.webkitFullscreenEnabled) {
				callback(_Scheduler_succeed({ $: 'Prefixed', a: 'webkit' }));
			} else {
				callback(_Scheduler_succeed({ $: 'Unsupported' }));
			}
		} catch (e) {
			callback(_Scheduler_succeed({ $: 'Unsupported' }));
		}
	});
};
