/*!
 * jQuery 4 compatibility shim
 *
 * jQuery 4.0 で削除されたユーティリティ関数を復元する。
 * 自前のコードは jQuery 4 対応済みだが、以下の外部プラグイン（縮小版）が
 * 旧APIを内部で使っているため、jQuery 本体の直後にこのファイルを読み込む。
 *   - Bootstrap 3.3.5      ($.isFunction / $.camelCase / $.isWindow / $.type)
 *   - Magnific Popup 1.1.0 ($.isArray / $.isFunction)
 *   - jQuery UI 1.11.4     ($.isArray / $.isFunction / $.trim / $.now ほか)
 *   - jQuery tmpl          ($.isArray / $.trim)
 * 既に定義されている関数は上書きしない。
 */
( function( $ ) {
	"use strict";

	if ( !$ ) {
		return;
	}

	var class2type = {},
		toString = class2type.toString,
		rtrim = /^[\s﻿\xA0]+|[\s﻿\xA0]+$/g,
		rdashAlpha = /-([a-z])/g,
		rmsPrefix = /^-ms-/;

	"Boolean Number String Function Array Date RegExp Object Error Symbol"
		.split( " " )
		.forEach( function( name ) {
			class2type[ "[object " + name + "]" ] = name.toLowerCase();
		} );

	var shims = {
		isArray: Array.isArray,

		isFunction: function( obj ) {
			return typeof obj === "function";
		},

		isWindow: function( obj ) {
			return obj != null && obj === obj.window;
		},

		isNumeric: function( obj ) {
			var type = typeof obj;
			return ( type === "number" || type === "string" ) &&
				!isNaN( obj - parseFloat( obj ) );
		},

		type: function( obj ) {
			if ( obj == null ) {
				return obj + "";
			}
			return typeof obj === "object" || typeof obj === "function" ?
				class2type[ toString.call( obj ) ] || "object" :
				typeof obj;
		},

		trim: function( text ) {
			return text == null ? "" : ( text + "" ).replace( rtrim, "" );
		},

		now: Date.now,

		camelCase: function( string ) {
			return string.replace( rmsPrefix, "ms-" ).replace( rdashAlpha, function( _all, letter ) {
				return letter.toUpperCase();
			} );
		},

		nodeName: function( elem, name ) {
			return !!elem && !!elem.nodeName &&
				elem.nodeName.toLowerCase() === name.toLowerCase();
		},

		parseJSON: JSON.parse,

		unique: $.uniqueSort
	};

	$.each( shims, function( name, fn ) {
		if ( typeof $[ name ] === "undefined" ) {
			$[ name ] = fn;
		}
	} );
} )( window.jQuery );
